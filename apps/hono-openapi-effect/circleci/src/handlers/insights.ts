import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    org_id: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'The unique ID of the organization' }),
                    ),
                    project_id: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'The unique ID of the project' }),
                    ),
                    project_data: Schema.optionalKey(
                      Schema.Struct({
                        metrics: Schema.Struct({
                          total_runs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The total number of runs, including runs that are still on-hold or running.',
                            }),
                          total_duration_secs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({ description: 'Total duration, in seconds.' }),
                          total_credits_used: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The total credits consumed over the current timeseries interval.',
                            }),
                          success_rate: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ),
                          throughput: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'The average number of runs per day.' }),
                        }).annotate({
                          description:
                            'Metrics aggregated across all workflows and branches for a project.',
                        }),
                        trends: Schema.Struct({
                          total_runs: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'The trend value for total number of runs.' }),
                          total_duration_secs: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'Trend value for total duration.' }),
                          total_credits_used: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description: 'The trend value for total credits consumed.',
                          }),
                          success_rate: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'The trend value for the success rate.' }),
                          throughput: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description: 'Trend value for the average number of runs per day.',
                          }),
                        }).annotate({
                          description:
                            'Metric trends aggregated across all workflows and branches for a project.',
                        }),
                      }).annotate({
                        description: 'Metrics and trends data aggregated for a given project.',
                      }),
                    ),
                    project_workflow_data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          workflow_name: Schema.String.annotate({
                            description: 'The name of the workflow.',
                            jsonSchemaExamples: ['build-and-test'],
                          }),
                          metrics: Schema.Struct({
                            total_credits_used: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                            p95_duration_secs: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'The 95th percentile duration among a group of workflow runs.',
                            }),
                            total_runs: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                            success_rate: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ),
                          }).annotate({
                            description:
                              'Metrics aggregated across a workflow or branchfor a project.',
                          }),
                          trends: Schema.Struct({
                            total_credits_used: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description: 'The trend value for total credits consumed.',
                            }),
                            p95_duration_secs: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'The 95th percentile duration among a group of workflow runs.',
                            }),
                            total_runs: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description: 'The trend value for total number of runs.',
                            }),
                            success_rate: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({ description: 'The trend value for the success rate.' }),
                          }).annotate({
                            description:
                              'Trends aggregated across a workflow or branch for a project.',
                          }),
                        }),
                      ).annotate({
                        description:
                          'A list of metrics and trends data for workflows for a given project.',
                      }),
                    ),
                    project_workflow_branch_data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          workflow_name: Schema.String.annotate({
                            description: 'The name of the workflow.',
                            jsonSchemaExamples: ['build-and-test'],
                          }),
                          branch: Schema.String.annotate({
                            description: "The VCS branch of a workflow's trigger.",
                            jsonSchemaExamples: ['main'],
                          }),
                          metrics: Schema.Struct({
                            total_credits_used: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                            p95_duration_secs: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'The 95th percentile duration among a group of workflow runs.',
                            }),
                            total_runs: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                            success_rate: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ),
                          }).annotate({
                            description:
                              'Metrics aggregated across a workflow or branchfor a project.',
                          }),
                          trends: Schema.Struct({
                            total_credits_used: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description: 'The trend value for total credits consumed.',
                            }),
                            p95_duration_secs: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'The 95th percentile duration among a group of workflow runs.',
                            }),
                            total_runs: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description: 'The trend value for total number of runs.',
                            }),
                            success_rate: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({ description: 'The trend value for the success rate.' }),
                          }).annotate({
                            description:
                              'Trends aggregated across a workflow or branch for a project.',
                          }),
                        }),
                      ).annotate({
                        description:
                          'A list of metrics and trends data for branches for a given project.',
                      }),
                    ),
                    all_branches: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description: "The VCS branch of a workflow's trigger.",
                          jsonSchemaExamples: ['main'],
                        }),
                      ).annotate({
                        description: 'A list of all the branches for a given project.',
                      }),
                    ),
                    all_workflows: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description: 'The name of the workflow.',
                          jsonSchemaExamples: ['build-and-test'],
                        }),
                      ).annotate({
                        description: 'A list of all the workflows for a given project.',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'reporting-window': Schema.optionalKey(
            Schema.Literals([
              'last-7-days',
              'last-90-days',
              'last-24-hours',
              'last-30-days',
              'last-60-days',
            ]),
          ),
          branches: Schema.optionalKey(Schema.Struct({})),
          'workflow-names': Schema.optionalKey(Schema.Struct({})),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    org_id: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'The unique ID of the organization' }),
                    ),
                    project_id: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'The unique ID of the project' }),
                    ),
                    project_data: Schema.optionalKey(
                      Schema.Struct({
                        metrics: Schema.Struct({
                          total_runs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The total number of runs, including runs that are still on-hold or running.',
                            }),
                          total_duration_secs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({ description: 'Total duration, in seconds.' }),
                          total_credits_used: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The total credits consumed over the current timeseries interval.',
                            }),
                          success_rate: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ),
                          throughput: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'The average number of runs per day.' }),
                        }).annotate({
                          description:
                            'Metrics aggregated across all workflows and branches for a project.',
                        }),
                        trends: Schema.Struct({
                          total_runs: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'The trend value for total number of runs.' }),
                          total_duration_secs: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'Trend value for total duration.' }),
                          total_credits_used: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description: 'The trend value for total credits consumed.',
                          }),
                          success_rate: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'The trend value for the success rate.' }),
                          throughput: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description: 'Trend value for the average number of runs per day.',
                          }),
                        }).annotate({
                          description:
                            'Metric trends aggregated across all workflows and branches for a project.',
                        }),
                      }).annotate({
                        description: 'Metrics and trends data aggregated for a given project.',
                      }),
                    ),
                    project_workflow_data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          workflow_name: Schema.String.annotate({
                            description: 'The name of the workflow.',
                            jsonSchemaExamples: ['build-and-test'],
                          }),
                          metrics: Schema.Struct({
                            total_credits_used: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                            p95_duration_secs: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'The 95th percentile duration among a group of workflow runs.',
                            }),
                            total_runs: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                            success_rate: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ),
                          }).annotate({
                            description:
                              'Metrics aggregated across a workflow or branchfor a project.',
                          }),
                          trends: Schema.Struct({
                            total_credits_used: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description: 'The trend value for total credits consumed.',
                            }),
                            p95_duration_secs: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'The 95th percentile duration among a group of workflow runs.',
                            }),
                            total_runs: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description: 'The trend value for total number of runs.',
                            }),
                            success_rate: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({ description: 'The trend value for the success rate.' }),
                          }).annotate({
                            description:
                              'Trends aggregated across a workflow or branch for a project.',
                          }),
                        }),
                      ).annotate({
                        description:
                          'A list of metrics and trends data for workflows for a given project.',
                      }),
                    ),
                    project_workflow_branch_data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          workflow_name: Schema.String.annotate({
                            description: 'The name of the workflow.',
                            jsonSchemaExamples: ['build-and-test'],
                          }),
                          branch: Schema.String.annotate({
                            description: "The VCS branch of a workflow's trigger.",
                            jsonSchemaExamples: ['main'],
                          }),
                          metrics: Schema.Struct({
                            total_credits_used: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                            p95_duration_secs: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'The 95th percentile duration among a group of workflow runs.',
                            }),
                            total_runs: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                            success_rate: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ),
                          }).annotate({
                            description:
                              'Metrics aggregated across a workflow or branchfor a project.',
                          }),
                          trends: Schema.Struct({
                            total_credits_used: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description: 'The trend value for total credits consumed.',
                            }),
                            p95_duration_secs: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'The 95th percentile duration among a group of workflow runs.',
                            }),
                            total_runs: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description: 'The trend value for total number of runs.',
                            }),
                            success_rate: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({ description: 'The trend value for the success rate.' }),
                          }).annotate({
                            description:
                              'Trends aggregated across a workflow or branch for a project.',
                          }),
                        }),
                      ).annotate({
                        description:
                          'A list of metrics and trends data for branches for a given project.',
                      }),
                    ),
                    all_branches: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description: "The VCS branch of a workflow's trigger.",
                          jsonSchemaExamples: ['main'],
                        }),
                      ).annotate({
                        description: 'A list of all the branches for a given project.',
                      }),
                    ),
                    all_workflows: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description: 'The name of the workflow.',
                          jsonSchemaExamples: ['build-and-test'],
                        }),
                      ).annotate({
                        description: 'A list of all the workflows for a given project.',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'reporting-window': Schema.optionalKey(
            Schema.Literals([
              'last-7-days',
              'last-90-days',
              'last-24-hours',
              'last-30-days',
              'last-60-days',
            ]).annotate({
              description:
                'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
              jsonSchemaExamples: ['last-90-days'],
            }),
          ),
          branches: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
              jsonSchemaExamples: [['main', 'feature']],
            }),
          ),
          'workflow-names': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
              jsonSchemaExamples: [['build', 'test-and-deploy']],
            }),
          ),
        }).annotate({ description: 'Filters for the project summary metrics and trends.' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_page_token: Schema.String.annotate({
                      description:
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                    }),
                    items: Schema.Array(
                      Schema.Struct({
                        name: Schema.String.annotate({
                          description: 'The name of the workflow.',
                          jsonSchemaExamples: ['build-and-test'],
                        }),
                        min_started_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'The start time for the earliest execution included in the metrics.',
                        }),
                        max_ended_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'The end time of the last execution included in the metrics.',
                        }),
                        timestamp: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description: 'The start of the interval for timeseries metrics.',
                        }),
                        metrics: Schema.Struct({
                          total_runs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The total number of runs, including runs that are still on-hold or running.',
                            }),
                          failed_runs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({ description: 'The number of failed runs.' }),
                          successful_runs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({ description: 'The number of successful runs.' }),
                          throughput: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'The average number of runs per day.' }),
                          median_credits_used: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The median credits consumed over the current timeseries interval.',
                            }),
                          total_credits_used: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The total credits consumed over the current timeseries interval.',
                            }),
                          duration_metrics: Schema.Struct({
                            min: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The minimum duration, in seconds, among a group of runs.',
                              }),
                            median: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The median duration, in seconds, among a group of runs.',
                              }),
                            max: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description: 'The max duration, in seconds, among a group of runs.',
                              }),
                            p95: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The 95th percentile duration, in seconds, among a group of runs.',
                              }),
                            total: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The total duration, in seconds, added across a group of runs.',
                              }),
                          }).annotate({
                            description: 'Metrics relating to the duration of runs for a workflow.',
                          }),
                        }).annotate({ description: "Metrics relating to a workflow's runs." }),
                      }),
                    ).annotate({
                      description: 'Aggregate metrics for a workflow at a time granularity',
                    }),
                  }).annotate({ description: 'Project level timeseries metrics response' }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch: Schema.optionalKey(Schema.String),
          granularity: Schema.optionalKey(Schema.Literals(['daily', 'hourly'])),
          'start-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'end-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    org_data: Schema.Struct({
                      metrics: Schema.Struct({
                        total_runs: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({
                            description:
                              'The total number of runs, including runs that are still on-hold or running.',
                          }),
                        total_duration_secs: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({ description: 'Total duration, in seconds.' }),
                        total_credits_used: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({
                            description:
                              'The total credits consumed over the current timeseries interval.',
                          }),
                        success_rate: Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                        throughput: Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ).annotate({ description: 'The average number of runs per day.' }),
                      }).annotate({ description: 'Metrics for a single org metrics.' }),
                      trends: Schema.Struct({
                        total_runs: Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ).annotate({ description: 'The trend value for total number of runs.' }),
                        total_duration_secs: Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ).annotate({ description: 'Trend value for total duration.' }),
                        total_credits_used: Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ).annotate({ description: 'The trend value for total credits consumed.' }),
                        success_rate: Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ).annotate({ description: 'The trend value for the success rate.' }),
                        throughput: Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ).annotate({
                          description: 'Trend value for the average number of runs per day.',
                        }),
                      }).annotate({ description: 'Trends for a single org.' }),
                    }).annotate({ description: 'Aggregated metrics for an org, with trends.' }),
                    org_project_data: Schema.Array(
                      Schema.Struct({
                        project_name: Schema.String.annotate({
                          description: 'The name of the project.',
                          jsonSchemaExamples: ['api-preview-docs'],
                        }),
                        metrics: Schema.Struct({
                          total_credits_used: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The total credits consumed over the current timeseries interval.',
                            }),
                          total_duration_secs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({ description: 'Total duration, in seconds.' }),
                          total_runs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The total number of runs, including runs that are still on-hold or running.',
                            }),
                          success_rate: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ),
                        }).annotate({
                          description: 'Metrics for a single project, across all branches.',
                        }),
                        trends: Schema.Struct({
                          total_credits_used: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description: 'The trend value for total credits consumed.',
                          }),
                          total_duration_secs: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'Trend value for total duration.' }),
                          total_runs: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'The trend value for total number of runs.' }),
                          success_rate: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'The trend value for the success rate.' }),
                        }).annotate({
                          description: 'Trends for a single project, across all branches.',
                        }),
                      }),
                    ).annotate({
                      description: 'Metrics for a single project, across all branches',
                    }),
                    all_projects: Schema.Array(Schema.String).annotate({
                      description: 'A list of all the project names in the organization.',
                    }),
                  }).annotate({
                    description:
                      'Summary metrics with trends for the entire org, and for each project.',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug': Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'reporting-window': Schema.optionalKey(
            Schema.Literals([
              'last-7-days',
              'last-90-days',
              'last-24-hours',
              'last-30-days',
              'last-60-days',
            ]),
          ),
          'project-names': Schema.optionalKey(Schema.Struct({})),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    org_id: Schema.Unknown.annotate({
                      description: 'The unique ID of the organization',
                    }),
                    project_id: Schema.Unknown.annotate({
                      description: 'The unique ID of the project',
                    }),
                    branches: Schema.Array(
                      Schema.String.annotate({
                        description: "The VCS branch of a workflow's trigger.",
                        jsonSchemaExamples: ['main'],
                      }),
                    ).annotate({ description: 'A list of all the branches for a given project.' }),
                  }).annotate({ description: 'Project branches response.' }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'workflow-name': Schema.optionalKey(Schema.String) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'flaky-tests': Schema.Array(
                      Schema.Struct({
                        'time-wasted': Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .check(
                              Schema.makeFilter((input) =>
                                Schema.is(
                                  Schema.Union([
                                    Schema.BigInt,
                                    Schema.Number.check(Schema.isInt()),
                                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                                  ])
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.BigInt,
                                        SchemaTransformation.transform({
                                          decode: (input) => BigInt(input),
                                          encode: (output) => output,
                                        }),
                                      ),
                                    )
                                    .check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                      Schema.isGreaterThanOrEqualToBigInt(0n),
                                    ),
                                )(input),
                              ),
                            ),
                        ),
                        'workflow-created-at': Schema.String.annotate({
                          description: 'The date and time when workflow was created.',
                        }),
                        'workflow-id': Schema.Unknown.annotate({
                          description:
                            'The ID of the workflow associated with the provided test counts',
                        }),
                        classname: Schema.String.annotate({
                          description: 'The class the test belongs to.',
                        }),
                        'pipeline-number': Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Union([
                                  Schema.BigInt,
                                  Schema.Number.check(Schema.isInt()),
                                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                                ])
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.BigInt,
                                      SchemaTransformation.transform({
                                        decode: (input) => BigInt(input),
                                        encode: (output) => output,
                                      }),
                                    ),
                                  )
                                  .check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                    Schema.isGreaterThanOrEqualToBigInt(0n),
                                  ),
                              )(input),
                            ),
                          )
                          .annotate({ description: 'The number of the pipeline.' }),
                        'workflow-name': Schema.String.annotate({
                          description: 'The name of the workflow.',
                        }),
                        'test-name': Schema.String.annotate({
                          description: 'The name of the test.',
                        }),
                        'job-name': Schema.String.annotate({ description: 'The name of the job.' }),
                        'job-number': Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Union([
                                  Schema.BigInt,
                                  Schema.Number.check(Schema.isInt()),
                                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                                ])
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.BigInt,
                                      SchemaTransformation.transform({
                                        decode: (input) => BigInt(input),
                                        encode: (output) => output,
                                      }),
                                    ),
                                  )
                                  .check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                    Schema.isGreaterThanOrEqualToBigInt(0n),
                                  ),
                              )(input),
                            ),
                          )
                          .annotate({ description: 'The number of the job.' }),
                        'times-flaked': Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({ description: 'The number of times the test flaked.' }),
                        source: Schema.String.annotate({ description: 'The source of the test.' }),
                        file: Schema.String.annotate({
                          description: 'The file the test belongs to.',
                        }),
                      }),
                    ).annotate({
                      description:
                        'A list of all instances of flakes. Note that a test is no longer considered flaky after 2 weeks have passed without a flake. Each flake resets this timer.',
                    }),
                    'total-flaky-tests': Schema.Number.annotate({
                      description:
                        'A count of unique tests that have failed. If your project has N tests that have flaked multiple times each, this will be equal to N.',
                      jsonSchemaExamples: [5],
                    }),
                  }).annotate({ description: 'Flaky tests response' }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    items: Schema.Array(
                      Schema.Struct({
                        name: Schema.String.annotate({
                          description: 'The name of the workflow.',
                          jsonSchemaExamples: ['build-and-test'],
                        }),
                        metrics: Schema.Struct({
                          total_runs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The total number of runs, including runs that are still on-hold or running.',
                            }),
                          successful_runs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({ description: 'The number of successful runs.' }),
                          mttr: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The mean time to recovery (mean time between failures and their next success) in seconds.',
                            }),
                          total_credits_used: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                            }),
                          failed_runs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({ description: 'The number of failed runs.' }),
                          success_rate: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ),
                          duration_metrics: Schema.Struct({
                            min: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The minimum duration, in seconds, among a group of runs.',
                              }),
                            mean: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The mean duration, in seconds, among a group of runs.',
                              }),
                            median: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The median duration, in seconds, among a group of runs.',
                              }),
                            p95: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The 95th percentile duration, in seconds, among a group of runs.',
                              }),
                            max: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description: 'The max duration, in seconds, among a group of runs.',
                              }),
                            standard_deviation: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'The standard deviation, in seconds, among a group of runs.',
                            }),
                          }).annotate({
                            description: 'Metrics relating to the duration of runs for a workflow.',
                          }),
                          total_recoveries: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description: 'The number of recovered workflow executions per day.',
                            }),
                          throughput: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'The average number of runs per day.' }),
                        }).annotate({ description: "Metrics relating to a workflow's runs." }),
                        window_start: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'The timestamp of the first build within the requested reporting window.',
                        }),
                        window_end: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'The timestamp of the last build within the requested reporting window.',
                        }),
                        project_id: Schema.Unknown.annotate({
                          description: 'The unique ID of the project',
                        }),
                      }),
                    ).annotate({ description: 'Workflow summary metrics.' }),
                    next_page_token: Schema.String.annotate({
                      description:
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                    }),
                  }).annotate({ description: 'Paginated workflow summary metrics.' }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page-token': Schema.optionalKey(Schema.String),
          'all-branches': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          branch: Schema.optionalKey(Schema.String),
          'reporting-window': Schema.optionalKey(
            Schema.Literals([
              'last-7-days',
              'last-90-days',
              'last-24-hours',
              'last-30-days',
              'last-60-days',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    items: Schema.Array(
                      Schema.Struct({
                        id: Schema.String.check(Schema.isUUID()).annotate({
                          description: 'The unique ID of the workflow.',
                        }),
                        branch: Schema.String.annotate({
                          description: "The VCS branch of a Workflow's trigger.",
                          jsonSchemaExamples: ['main'],
                        }),
                        duration: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({ description: 'The duration in seconds of a run.' }),
                        created_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'The date and time the workflow was created.' }),
                        stopped_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'The date and time the workflow stopped.' }),
                        credits_used: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({
                            description:
                              'The number of credits used during execution. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                          }),
                        status: Schema.Literals([
                          'success',
                          'failed',
                          'error',
                          'canceled',
                          'unauthorized',
                        ]).annotate({ description: 'Workflow status.' }),
                        is_approval: Schema.Boolean.annotate({
                          description:
                            'Describes if the job is an approval job or not. Approval jobs are intermediary jobs that are created to pause the workflow until approved.',
                          jsonSchemaExamples: [false],
                        }),
                      }),
                    ).annotate({ description: 'Recent workflow runs.' }),
                    next_page_token: Schema.String.annotate({
                      description:
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                    }),
                  }).annotate({ description: 'Paginated recent workflow runs.' }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'all-branches': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          branch: Schema.optionalKey(Schema.String),
          'page-token': Schema.optionalKey(Schema.String),
          'start-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'end-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    items: Schema.Array(
                      Schema.Struct({
                        name: Schema.String.annotate({ description: 'The name of the job.' }),
                        metrics: Schema.Struct({
                          total_runs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The total number of runs, including runs that are still on-hold or running.',
                            }),
                          failed_runs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({ description: 'The number of failed runs.' }),
                          successful_runs: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({ description: 'The number of successful runs.' }),
                          duration_metrics: Schema.Struct({
                            min: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The minimum duration, in seconds, among a group of runs.',
                              }),
                            mean: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The mean duration, in seconds, among a group of runs.',
                              }),
                            median: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The median duration, in seconds, among a group of runs.',
                              }),
                            p95: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description:
                                  'The 95th percentile duration, in seconds, among a group of runs.',
                              }),
                            max: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                                Schema.isGreaterThanOrEqualToBigInt(0n),
                              )
                              .annotate({
                                description: 'The max duration, in seconds, among a group of runs.',
                              }),
                            standard_deviation: Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'The standard deviation, in seconds, among a group of runs.',
                            }),
                          }).annotate({
                            description:
                              'Metrics relating to the duration of runs for a workflow job.',
                          }),
                          success_rate: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ),
                          total_credits_used: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description:
                                'The total credits consumed by the job in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                            }),
                          throughput: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ description: 'The average number of runs per day.' }),
                        }).annotate({ description: "Metrics relating to a workflow job's runs." }),
                        window_start: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'The timestamp of the first build within the requested reporting window.',
                        }),
                        window_end: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'The timestamp of the last build within the requested reporting window.',
                        }),
                      }),
                    ).annotate({ description: 'Job summary metrics.' }),
                    next_page_token: Schema.String.annotate({
                      description:
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                    }),
                  }).annotate({ description: 'Paginated workflow job summary metrics.' }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page-token': Schema.optionalKey(Schema.String),
          'all-branches': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          branch: Schema.optionalKey(Schema.String),
          'reporting-window': Schema.optionalKey(
            Schema.Literals([
              'last-7-days',
              'last-90-days',
              'last-24-hours',
              'last-30-days',
              'last-60-days',
            ]),
          ),
          'job-name': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    metrics: Schema.Struct({
                      total_runs: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        )
                        .annotate({
                          description:
                            'The total number of runs, including runs that are still on-hold or running.',
                        }),
                      successful_runs: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        )
                        .annotate({ description: 'The number of successful runs.' }),
                      mttr: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        )
                        .annotate({
                          description:
                            'The mean time to recovery (mean time between failures and their next success) in seconds.',
                        }),
                      total_credits_used: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        )
                        .annotate({
                          description:
                            'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                        }),
                      failed_runs: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        )
                        .annotate({ description: 'The number of failed runs.' }),
                      success_rate: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                      completed_runs: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        )
                        .annotate({
                          description:
                            'The number of runs that ran to completion within the aggregation window',
                        }),
                      window_start: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The timestamp of the first build within the requested reporting window.',
                      }),
                      duration_metrics: Schema.Struct({
                        min: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({
                            description: 'The minimum duration, in seconds, among a group of runs.',
                          }),
                        mean: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({
                            description: 'The mean duration, in seconds, among a group of runs.',
                          }),
                        median: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({
                            description: 'The median duration, in seconds, among a group of runs.',
                          }),
                        p95: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({
                            description:
                              'The 95th percentile duration, in seconds, among a group of runs.',
                          }),
                        max: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({
                            description: 'The max duration, in seconds, among a group of runs.',
                          }),
                        standard_deviation: Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ).annotate({
                          description: 'The standard deviation, in seconds, among a group of runs.',
                        }),
                      }).annotate({
                        description: 'Metrics relating to the duration of runs for a workflow.',
                      }),
                      window_end: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The timestamp of the last build within the requested reporting window.',
                      }),
                      throughput: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The average number of runs per day.' }),
                    }).annotate({
                      description: 'Metrics aggregated across a workflow for a given time window.',
                    }),
                    trends: Schema.Struct({
                      total_runs: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The trend value for total number of runs.' }),
                      failed_runs: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The trend value for number of failed runs.' }),
                      success_rate: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The trend value for the success rate.' }),
                      p95_duration_secs: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'Trend value for the 95th percentile duration for a workflow for a given time window.',
                      }),
                      median_duration_secs: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'Trend value for the 50th percentile duration for a workflow for a given time window.',
                      }),
                      total_credits_used: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The trend value for total credits consumed.' }),
                      mttr: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'trend for mean time to recovery (mean time between failures and their next success).',
                      }),
                      throughput: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'Trend value for the average number of runs per day.',
                      }),
                    }).annotate({
                      description:
                        'Trends for aggregated metrics across a workflow for a given time window.',
                    }),
                    workflow_names: Schema.Array(Schema.String).annotate({
                      description: 'A list of all the workflow names for a given project.',
                    }),
                  }).annotate({
                    description: 'Workflow level aggregated metrics and trends response',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'all-branches': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          branch: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    average_test_count: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                        Schema.isGreaterThanOrEqualToBigInt(0n),
                      )
                      .annotate({ description: 'The average number of tests executed per run' }),
                    most_failed_tests: Schema.Array(
                      Schema.Struct({
                        p95_duration: Schema.Number.annotate({
                          description:
                            'The 95th percentile duration, in seconds, among a group of test runs.',
                        }),
                        total_runs: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({ description: 'The total number of times the test was run.' }),
                        classname: Schema.String.annotate({
                          description: 'The class the test belongs to.',
                        }),
                        failed_runs: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({ description: 'The number of times the test failed' }),
                        flaky: Schema.Boolean.annotate({
                          description: 'Whether the test is flaky.',
                        }),
                        source: Schema.String.annotate({ description: 'The source of the test.' }),
                        file: Schema.String.annotate({
                          description: 'The file the test belongs to.',
                        }),
                        job_name: Schema.String.annotate({ description: 'The name of the job.' }),
                        test_name: Schema.String.annotate({ description: 'The name of the test.' }),
                      }),
                    ).annotate({ description: 'Metrics for the most frequently failing tests' }),
                    most_failed_tests_extra: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                        Schema.isGreaterThanOrEqualToBigInt(0n),
                      )
                      .annotate({
                        description:
                          'The number of tests with the same success rate being omitted from most_failed_tests',
                      }),
                    slowest_tests: Schema.Array(
                      Schema.Struct({
                        p95_duration: Schema.Number.annotate({
                          description:
                            'The 95th percentile duration, in seconds, among a group of test runs.',
                        }),
                        total_runs: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({ description: 'The total number of times the test was run.' }),
                        classname: Schema.String.annotate({
                          description: 'The class the test belongs to.',
                        }),
                        failed_runs: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({ description: 'The number of times the test failed' }),
                        flaky: Schema.Boolean.annotate({
                          description: 'Whether the test is flaky.',
                        }),
                        source: Schema.String.annotate({ description: 'The source of the test.' }),
                        file: Schema.String.annotate({
                          description: 'The file the test belongs to.',
                        }),
                        job_name: Schema.String.annotate({ description: 'The name of the job.' }),
                        test_name: Schema.String.annotate({ description: 'The name of the test.' }),
                      }),
                    ).annotate({ description: 'Metrics for the slowest running tests' }),
                    slowest_tests_extra: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                        Schema.isGreaterThanOrEqualToBigInt(0n),
                      )
                      .annotate({
                        description:
                          'The number of tests with the same duration rate being omitted from slowest_tests',
                      }),
                    total_test_runs: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                        Schema.isGreaterThanOrEqualToBigInt(0n),
                      )
                      .annotate({ description: 'The total number of test runs' }),
                    test_runs: Schema.Array(
                      Schema.Struct({
                        pipeline_number: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                            Schema.isGreaterThanOrEqualToBigInt(0n),
                          )
                          .annotate({
                            description:
                              'The number of the pipeline associated with the provided test counts',
                          }),
                        workflow_id: Schema.Unknown.annotate({
                          description:
                            'The ID of the workflow associated with the provided test counts',
                        }),
                        success_rate: Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ).annotate({ description: 'The success rate calculated from test counts' }),
                        test_counts: Schema.Struct({
                          error: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({ description: 'The number of tests with the error status' }),
                          failure: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description: 'The number of tests with the failure status',
                            }),
                          skipped: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description: 'The number of tests with the skipped status',
                            }),
                          success: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({
                              description: 'The number of tests with the success status',
                            }),
                          total: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(0n),
                            )
                            .annotate({ description: 'The total number of tests' }),
                        }).annotate({ description: 'Test counts for a given pipeline number' }),
                      }),
                    ).annotate({
                      description: 'Test counts grouped by pipeline number and workflow id',
                    }),
                  }).annotate({ description: 'Project level test metrics response' }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch: Schema.optionalKey(Schema.String),
          'all-branches': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
