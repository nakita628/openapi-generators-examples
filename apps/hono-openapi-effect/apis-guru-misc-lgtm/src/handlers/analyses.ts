import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AnalysisSchema, OperationSchema } from '../components'

export const analysesHandler = new Hono()
  .get(
    '/analyses/:analysis-id',
    describeRoute({
      description:
        'Get a summary of the analysis results for a specific analysis identifier.\n\nTo find the analysis identifier for a commit, use the `/analyses/{project-id}/commits/{commit-id}` endpoint. For more information, see [Get analysis summary for a specific commit](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAnalysisForCommit).\n\nThis endpoint reports the commit analyzed and a summary of the results for each language. Alternatively, you can use this identifier to download full details  of all the alerts found by the analysis. For more information, see [Get detailed alert information](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAlerts).\n',
      operationId: 'getAnalysis',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { analysisExample: { $ref: '#/components/examples/analysisExample' } },
              schema: resolver(Schema.toStandardSchemaV1(AnalysisSchema)),
            },
          },
          description: 'Success. Requested data returned.',
        },
      },
      security: [{ 'access-token': [] }],
      summary: 'Get analysis summary',
      tags: ['Analyses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'analysis-id': Schema.String.check(
            Schema.isPattern(/[a-f0-9]+/),
            Schema.makeFilter((input) => [...input].length === 40, {
              expected: 'a string of 40 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:analysis-id/alerts',
    describeRoute({
      description:
        'Download all the alerts found by an analysis.\nUse the `Accept:` request header to specify the output media type as either CSV or [SARIF](https://lgtm.com/help/lgtm/sarif-results-file): \n\n- `application/sarif+json`: Alerts in SARIF format. If no version is specified the latest supported SARIF version is used.\n- `application/json`: Alerts in SARIF format (*deprecated*). \n  If no version is specified, [SARIF 2.0.0](http://docs.oasis-open.org/sarif/sarif/v2.0/sarif-v2.0.html) \n  is used for backwards compatibility.\n\n- `text/csv`: Alerts in CSV format. The `text/csv` media type has two optional parameters:\n   - `charset`: determines the character encoding of the text, by default UTF-8.\n   - `header`: determines whether a header row with column names is `present` or `absent`.\n      The default value for this parameter is `present`.\n      For example, an Accept header with value `text/csv; header=absent` \n      would result in CSV output without a header row.\n    \n\n\n\nTo find the analysis identifier for a commit, use the `/analyses/{project-id}/commits/{commit-id}`  endpoint. For more information, see [Get analysis summary for a specific commit](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAnalysisForCommit). \n',
      operationId: 'getAlerts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({ jsonSchemaDeprecated: true }),
                ),
              ),
            },
            'application/sarif+json': {
              examples: {},
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
            'text/csv': {
              examples: {},
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Success. Requested data returned.',
        },
      },
      security: [{ 'access-token': [] }],
      summary: 'Get detailed alert information',
      tags: ['Analyses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'analysis-id': Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sarif-version': Schema.optionalKey(Schema.String),
          'excluded-files': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:project-id',
    describeRoute({
      description:
        "Trigger the analysis of a specific commit to a project. If a previous attempt to analyze that commit failed, this triggers a fresh analysis.  This is supported for all LGTM projects, regardless of repository type or host. The commit must be available in the main repository, but can be on a branch that isn't tracked by LGTM. For both LGTM.com and LGTM Enterprise, you must include an access token with the `analyses:write` scope.\n\nWhen you request the analysis of a commit, the API returns:\n- `operation-id`: used to track the status of the task using the `/operations` endpoint. For more information, see [Get operation status](https://lgtm.com/help/lgtm/api/api-v1#opIdgetOperation).\n- `status`: initially pending.\n- `task-result`: containing information about the progress and results of the analysis.\n",
      operationId: 'requestAnalysis',
      responses: {
        '202': {
          content: {
            'application/json': {
              examples: {
                analysisRequestExample: { $ref: '#/components/examples/analysisRequestExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(OperationSchema)),
            },
          },
          description: 'Accepted. Analysis triggered. Tracking data returned.',
        },
      },
      security: [{ 'access-token': [] }],
      summary: 'Run analysis of a specific commit',
      tags: ['Analyses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-id': Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          language: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(10))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:project-id/commits/:commit-id',
    describeRoute({
      description:
        'Get a summary of the analysis results for a specific commit, or the latest commit, to a project. (For projects configured for sparse or upload analysis, only `latest` is supported.) \n\nThis endpoint reports a summary of results for each language, and also the analysis identifier. You can use the analysis identifier to download full details of all the alerts  found by the analysis. For more information, see [Get detailed alert information](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAlerts).\n',
      operationId: 'getAnalysisForCommit',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { analysisExample: { $ref: '#/components/examples/analysisExample' } },
              schema: resolver(Schema.toStandardSchemaV1(AnalysisSchema)),
            },
          },
          description: 'Success. Data returned.',
        },
      },
      security: [{ 'access-token': [] }],
      summary: 'Get analysis summary for a specific commit',
      tags: ['Analyses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-id': Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          'commit-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
