import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const LanguageStatsSchema = type({
  'alerts?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of alerts for this language.',
  ),
  'analysis-date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the commit was analyzed.'),
  'commit-date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the commit.'),
  'commit-id?': type('string').describe(
    'The latest successfully analyzed commit for the language. All statistics refer to this commit.',
  ),
  'language?': type('string').describe('The short name for the language.'),
  'lines?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of lines of code for this language.',
  ),
  'status?': type("'success' | 'failure' | 'pending'").describe(
    'The status of the analysis of this language.',
  ),
})

export type LanguageStats = typeof LanguageStatsSchema.infer

export const ProjectSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The numeric identifier of the project.'),
  'name?': type('string').describe('The display name of the project.'),
  'url?': type('string').describe('The full URL of the project on LGTM.'),
  'url-identifier?': type('string').describe('The URL identifier of the project.'),
})

export type Project = typeof ProjectSchema.infer

export const AnalysisSchema = type({
  'commit-id?': type('string').describe(
    'The commit identifier.\nThe commit identifier is included only if the same commit was successfully analyzed for all languages. A detailed breakdown of which commit was analyzed for each language is provided in the `languages` property.\n',
  ),
  'id?': type('string').describe('The analysis identifier.'),
  'languages?': type(LanguageStatsSchema).array().describe('Per-language information.'),
  'log-url?': type('string').describe('A page on LGTM to view the logs for this analysis.'),
  'project?': ProjectSchema,
  'results-url?': type('string').describe('A page on LGTM to view the results of this analysis.'),
})

export type Analysis = typeof AnalysisSchema.infer

export const QueryPropertiesSchema = type({
  'id?': type('string').describe('The `@id` of the query.'),
  'name?': type('string').describe('The `@name` of the query.'),
  'severity?': type('string').describe('The severity of the query.'),
  'tags?': type('string[]').describe('The `@tags` associated with the query.'),
})

export type QueryProperties = typeof QueryPropertiesSchema.infer

export const QuerySchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The numeric identifier of the query.'),
  'language?': type('string').describe(
    'The [language code](https://lgtm.com/help/lgtm/analysis-faqs#which-languages-are-supported) of the query.',
  ),
  'name?': type('string').describe('The `@name` of the query.'),
  'pack?': type('string').describe('The name of the query pack that contains the query.'),
  'properties?': QueryPropertiesSchema,
  'url?': type('string').describe('A page on LGTM to view the details of the query.'),
})

export type Query = typeof QuerySchema.infer

export const CodereviewAlertsSchema = type({
  'fixed?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of alerts fixed by the patch for this query.',
  ),
  'new?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of alerts introduced by the patch for this query.',
  ),
  'query?': QuerySchema,
})

export type CodereviewAlerts = typeof CodereviewAlertsSchema.infer

export const CodereviewLanguagesSchema = type({
  'alerts?': type(CodereviewAlertsSchema)
    .array()
    .describe('The list of added and fixed alerts per query for this language.'),
  'fixed?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of alerts fixed by the patch for this language.',
  ),
  'language?': type('string').describe('The language analyzed.'),
  'new?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of alerts introduced by the patch for this language.',
  ),
  'status?': type("'pending' | 'failure' | 'success'").describe(
    'The status for analysis of this language.',
  ),
  'status-message?': type('string').describe(
    'The current state of analysis of this langauge. When available, a summary of analysis results.',
  ),
})

export type CodereviewLanguages = typeof CodereviewLanguagesSchema.infer

export const CodeReviewSchema = type({
  'id?': type('string').describe('The identifier for the review.'),
  'languages?': type(CodereviewLanguagesSchema)
    .array()
    .describe('Detailed information for each language analyzed.'),
  'results-url?': type('string').describe(
    'A page on LGTM to view the status and results of this code review.',
  ),
  'status?': type("'pending' | 'failure' | 'success'").describe('The status of the code review.'),
  'status-message?': type('string').describe('A summary of the current status of the code review.'),
})

export type CodeReview = typeof CodeReviewSchema.infer

export const HealthSchema = scope({
  HealthSchema: {
    'description?': ['string', '@', 'A description of the status of the service.'],
    'details?': [
      { '[string]': 'HealthSchema' },
      '@',
      'Details of the health of the service. This contains information about the status of the components on which the service depends.',
    ],
    'status?': ["'UNKNOWN' | 'UP' | 'DOWN'", '@', 'The status of the service.'],
  },
}).export().HealthSchema

export type Health = typeof HealthSchema.infer

export const MeasurementSchema = type({
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this metric was computed.'),
  'value?': type('number').describe('The value of this metric at the timestamp reported.'),
})

export type Measurement = typeof MeasurementSchema.infer

export const MetricSchema = type({
  'measurements?': type(MeasurementSchema)
    .array()
    .describe('A time series of values taken by the metric at different timestamps.'),
  'metric-id?': type('string').describe(
    'The identifier by which this metric is referenced in the API.',
  ),
})

export type Metric = typeof MetricSchema.infer

export const MetricNameSchema = type({
  'description?': type('string').describe(
    'The name by which the metric is listed in the user interface.',
  ),
  'metric-id?': type('string').describe(
    'The identifier by which this metric is referenced in the API.',
  ),
})

export type MetricName = typeof MetricNameSchema.infer

export const MetricsListSchema = type({
  'data?': type(MetricNameSchema)
    .array()
    .describe('The list of names and identifiers by which the metrics are referenced.'),
})

export type MetricsList = typeof MetricsListSchema.infer

export const QueryjobStatsSchema = type({
  'failed?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of projects for which the query failed.',
  ),
  'pending?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of projects scheduled for execution but pending. For very large jobs, not all projects are scheduled at the same time. Therefore, this number might increase as more projects are scheduled. This means that `successful + failed + pending` might be smaller than the total number of project that will be analyzed.\n',
  ),
  'success-with-result?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of projects for which the query returned results.'),
  'success-without-result?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of projects for which the query was successful but returned no results.'),
  'successful?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of projects for which the query completed succesfully. These are broken down further between the ones that have results (`success-with-result`) and the ones that do not (`success-without-result`): `successful = success-with-result + success-without-result`.\n',
  ),
})

export type QueryjobStats = typeof QueryjobStatsSchema.infer

export const QueryjobSchema = type({
  'id?': type('string').describe('The identifier for the QueryJob.'),
  'result-url?': type('string').describe('URL to view the result of the query job.'),
  'stats?': QueryjobStatsSchema,
})

export type Queryjob = typeof QueryjobSchema.infer

export const UploadSessionSchema = type({
  'id?': type('string').describe('The identifier of the upload session'),
  'url?': type('string.url').describe('The URL for uploading file content.'),
})

export type UploadSession = typeof UploadSessionSchema.infer

export const OperationSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The identifier for the operation.'),
  'status?': type("'pending' | 'done'").describe('Status of the operation.'),
  'task-result?': type(type(AnalysisSchema).or(CodeReviewSchema)).or(QueryjobSchema),
  'task-result-url?': type('string').describe(
    'The URL for the result of the task. For some operations, included only on completion.',
  ),
  'task-type': "'analysis' | 'codereview' | 'queryjob'",
  'uploads?': type({ '[string]': UploadSessionSchema }),
})

export type Operation = typeof OperationSchema.infer

export const ProjectLanguageStatsSchema = type(LanguageStatsSchema).and(
  type({
    'grade?': type("'A+' | 'A' | 'B' | 'C' | 'D' | 'E'").describe(
      'The grade of the code for this language.',
    ),
  }),
)

export type ProjectLanguageStats = typeof ProjectLanguageStatsSchema.infer

export const ProjectDetailsSchema = type(ProjectSchema).and(
  type({
    'languages?': type(ProjectLanguageStatsSchema).array().describe('Per-language information.'),
  }),
)

export type ProjectDetails = typeof ProjectDetailsSchema.infer

export const ProjectListSchema = type({
  'data?': type(ProjectSchema).array().describe('A single page of projects.'),
  'nextPageUrl?': type('string').describe(
    'The URL to retrieve the next page of projects. Omitted if there is no next page.',
  ),
})

export type ProjectList = typeof ProjectListSchema.infer

export const QueryResultEntrySchema = type({
  'file?': 'string',
  'line?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string.url',
  'value?': 'string',
})

export type QueryResultEntry = typeof QueryResultEntrySchema.infer

export const QueryjobProjectResultsSchema = type({
  'columns?': type('string[]').describe('Columns returned by the query.'),
  'data?': type(type(QueryResultEntrySchema).array())
    .array()
    .describe('Results of the query divided by row.'),
  'next?': type('string').describe(
    'URL for retrieving the next part of the results (if applicable).',
  ),
  'project?': ProjectSchema,
})

export type QueryjobProjectResults = typeof QueryjobProjectResultsSchema.infer

export const QueryjobResultsOverviewEntrySchema = type({
  'error?': type('string').describe('Error message. Only applies if `status` is `error`.'),
  'external?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of results that refer to elements outside the source tree (e.g., libraries). Only applies if `status` is `success`.',
  ),
  'internal?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of results that refer to elements within the source tree. Only applies if `status` is `success`.',
  ),
  'project?': ProjectSchema,
  'status?': type("'success' | 'error'").describe(
    'Describes whether the query was sucessfully executed against the project.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of results returned by the query. This is broken down further into `internal` and `external` results. Only applies if `status` is `success`.\n',
  ),
})

export type QueryjobResultsOverviewEntry = typeof QueryjobResultsOverviewEntrySchema.infer

export const QueryjobResultsOverviewSchema = type({
  'data?': type(QueryjobResultsOverviewEntrySchema).array(),
  'next?': 'string',
})

export type QueryjobResultsOverview = typeof QueryjobResultsOverviewSchema.infer

export const VersionSchema = type({
  'apiVersion?': type('string').describe('The version number of the API.'),
})

export type Version = typeof VersionSchema.infer

export const AccessTokenSecurityScheme = {
  description:
    '\n\nLGTM Enterprise users need to create and use an access token to authenticate with this API. This is optional for LGTM.com users unless they want to submit a CodeQL query for analysis of one or more projects, or to request the analysis of a patch or commit. LGTM.com users also need an access token to  check on the progress of long running tasks using the `/operations` endpoint.\nLog in to LGTM and use the **Create token** option in your Account settings page. For more detailed information, see [Authentication with the API](https://lgtm.com/help/lgtm/api/authentication-api) and [Managing access tokens](https://lgtm.com/help/lgtm/api/managing-access-tokens).\nIf you include an access token in the header of a request to the API  for data, it must have the scopes required by that endpoint. Access tokens are shown in the examples as: `Authorization: Bearer {access-token}`\n',
  scheme: 'bearer',
  type: 'http',
}

export const AnalysisExampleExample = {
  description:
    'A summary of the results of analysis. This includes links to the full results in LGTM and also to the log files generated during analysis.',
  summary: 'A successful analysis',
  value: {
    'commit-id': '04d7a2300feec9bbcc48185e370e3b5d3ae4da9d',
    id: '2e65208b2f1872634132566a1a0ce6392407297c',
    languages: [
      { alerts: 139, language: 'java', lines: 101498, status: 'success' },
      { alerts: 9, language: 'javascript', lines: 773, status: 'success' },
    ],
    'log-url':
      'https://lgtm.example.com/projects/g/apache/struts/logs/analysis/2e65208b2f1872634132566a1a0ce6392407297c',
    project: {
      id: 123456789,
      name: 'Apache Struts',
      url: 'https://lgtm.example.com/projects/g/apache/struts',
      'url-identifier': 'g/apache/struts',
    },
    'results-url':
      'https://lgtm.example.com/projects/g/apache/struts/analysis/2e65208b2f1872634132566a1a0ce6392407297c/files',
  },
}
export const AnalysisOperationExampleExample = {
  description:
    'Example of the initial response for a request to view the status of an operation. The response includes the task type and a link to the log page for the task.',
  summary: 'A successfully triggered task',
  value: {
    id: 1548841694385,
    status: 'pending',
    'task-result': {
      languages: [
        { language: 'cpp', status: 'pending' },
        { language: 'csharp', status: 'pending' },
        { language: 'java', status: 'pending' },
        { language: 'javascript', status: 'pending' },
        { language: 'python', status: 'pending' },
      ],
      'log-url': 'https://lgtm.com/logs/29a7017f6000333419dbb9829865e5786b91843d',
    },
    'task-type': 'analysis',
  },
}
export const AnalysisRequestExampleExample = {
  description: 'An operation entry tracking a running analysis task.',
  summary: 'A request for an analysis of a commit.',
  value: {
    id: 1508906426111,
    status: 'pending',
    'task-result': {
      'commit-id': '559de2c461e94ab636c959149c775bb27111fb48',
      id: '3d5a71d2b87880432aadb8166e79f984b3611fda',
      languages: [
        { language: 'javascript', status: 'pending' },
        { language: 'java', status: 'pending' },
      ],
      'log-url':
        'https://lgtm.com/projects/g/apache/commons-io/logs/analysis/3d5a71d2b87880432aadb8166e79f984b3611fda',
      project: {
        id: 38901173,
        name: 'apache/commons-io',
        url: 'https://lgtm.com/projects/g/apache/commons-io',
        'url-identifier': 'g/apache/commons-io',
      },
      'results-url':
        'https://lgtm.com/projects/g/apache/commons-io/analysis/3d5a71d2b87880432aadb8166e79f984b3611fda/files',
    },
    'task-result-url':
      'https://lgtm.com/api/v1.0/analyses/3d5a71d2b87880432aadb8166e79f984b3611fda',
    'task-type': 'analysis',
  },
}
export const ExternalOperationExampleExample = {
  description:
    'Example of the initial response for a task triggered by a request to add a project in `upload` mode for a repository with two languages. This includes the URLs where you should upload the two, externally-generated, databases for the project.',
  summary: 'A successfully triggered task to add a project in `upload` mode.',
  value: {
    id: 1548865134385,
    status: 'pending',
    'task-result': {
      'commit-id': 'c103e89d2151a9f83a1bab59e112a4bc41a8050d',
      languages: [
        { language: 'java', status: 'pending' },
        { language: 'javascript', status: 'pending' },
      ],
      'log-url': 'https://lgtm.example.com/logs/a5cfe527b55cecc91c45dba658775d482177495b',
    },
    'task-type': 'analysis',
    uploads: {
      java: {
        id: '755e8beb6f33c1e7e6a70f8a30dfc0a2d62bbb70e2912e9668a563f21bbcd9fb',
        url: 'https://lgtm.example.com/api/v1.0/snapshots/uploads/755e8beb6f33c1e7e6a70f8a30dfc0a2d62bbb70e2912e9668a563f21bbcd9fb',
      },
      javascript: {
        id: 'a8dcd65757901312f53f55d1cde2461a280309683fe99b0b3982f47e8adb9a49',
        url: 'https://lgtm.example.com/api/v1.0/snapshots/uploads/a8dcd65757901312f53f55d1cde2461a280309683fe99b0b3982f47e8adb9a49',
      },
    },
  },
}
export const HealthExampleExample = {
  description:
    'Example of a response for a system where all the core services are running well. Some of the worker services are not currently available to run tasks because  they are being provisioned or are booting up. The system can run `general` tasks but may not be able to run  `query` tasks that users request through the query console.\n',
  summary: 'Response to a request that included an access token with the scope `system:read`.',
  value: {
    details: [
      { database: { status: 'UP' } },
      { file_storage: { status: 'UP' } },
      { queue: { status: 'UP' } },
      { search: { status: 'UP' } },
      {
        workers: {
          description: 'The status of the least healthy worker type is UNKNOWN',
          details: [
            {
              QUERY: {
                description: 'The status of the healthiest of these workers is UNKNOWN',
                details: [{ 'query-001': { description: 'BOOTING', status: 'UNKNOWN' } }],
                status: 'UNKNOWN',
              },
            },
            {
              GENERAL: {
                description: 'The status of the healthiest of these workers is UP',
                details: [
                  { 'general-001': { description: 'EXECUTING', status: 'UP' } },
                  { 'general-002': { description: 'IDLE', status: 'UP' } },
                  { 'general-003': { description: 'EXECUTING', status: 'UP' } },
                  { 'general-004': { description: 'UNKNOWN', status: 'PROVISIONING' } },
                ],
                status: 'UP',
              },
            },
          ],
          status: 'UNKNOWN',
        },
      },
    ],
    status: 'UP',
  },
}
export const MetricExampleExample = {
  description: 'A time series of values for the metric.',
  summary: 'A metric',
  value: {
    measurements: [
      { timestamp: '2019-05-02T12:01:23.000+00:00', value: 1357 },
      { timestamp: '2019-05-01T11:35:22.000+00:00', value: 1234 },
    ],
    'metric-id': 'active-users',
  },
}
export const MetricsExampleExample = {
  description:
    'The list of identifiers (by which the various usage metrics can be referred to in the API), and their corresponding descriptions.',
  summary: 'A list of metric identifiers and descriptions',
  value: {
    data: [
      {
        description: 'Users who have used the LGTM web application in the past 180 days',
        'metric-id': 'active-users',
      },
      { description: 'Projects with Java analysis', 'metric-id': 'java-projects' },
    ],
  },
}
export const ProjectConfigurationExample = {
  description: 'The contents of the LGTM project configuration YAML.',
  summary: 'An LGTM project configuration.',
  value: 'path_classifiers:\n  test:\n    - test',
}
export const QueryjobsRequestExampleExample = {
  description: 'An operation entry tracking a query job task.',
  summary: 'Response to a request to run a query.',
  value: {
    id: 1508906426111,
    status: 'pending',
    'task-result': { $ref: '#/components/examples/queryjobsResponseExample' },
    'task-result-url': 'https://lgtm.com/api/v1.0/queryjobs/987654321',
    'task-type': 'queryjobs',
  },
}
export const QueryjobsResponseExampleExample = {
  description:
    'Example of the response to a request for the status of a running query job. The `stats` section reports the status for each project included in the query job. Use the `result-url` to see the results.\n',
  summary: 'Status of a query job.',
  value: {
    id: 'b45e291e7033460949ec986153c5416d22157d3e',
    'result-url': 'https://lgtm.com/query/b45e291e7033460949ec986153c5416d22157d3e',
    stats: {
      failed: 1,
      pending: 1,
      'success-with-result': 3,
      'success-without-result': 5,
      successful: 8,
    },
  },
}
export const RequestcodeReviewExampleExample = {
  description: 'A code review request, pending analysis for JavaScript.',
  summary: 'A code review request.',
  value: {
    id: 1000013,
    status: 'pending',
    'task-result': {
      id: 'e866b685a22f5d644a3dc1c9c145f56aab7d4350',
      languages: [
        {
          alerts: [],
          fixed: 0,
          language: 'javascript',
          new: 0,
          status: 'pending',
          'status-message': 'Starting up',
        },
      ],
      'results-url':
        'https://lgtm.com/projects/g/Semmle/code/rev/pr-e866b685a22f5d644a3dc1c9c145f56aab7d4350',
      status: 'pending',
      'status-message': 'Starting up',
    },
    'task-result-url':
      'https://lgtm.com/api/v1.0/codereviews/e866b685a22f5d644a3dc1c9c145f56aab7d4350',
    'task-type': 'codereview',
  },
}
export const SnapshotPartExample = {
  description:
    'The request body must contain a database part that was generated and prepared for upload to LGTM using the CodeQL CLI or the QL command-line tools.  For more information, see [Preparing snapshots to upload to LGTM](https://help.semmle.com/wiki/display/SD/Preparing+snapshots+to+upload+to+LGTM). \n',
  value: 'The name of database file to upload.',
}

export const getHandler = defineHandler({ response: { '~standard': VersionSchema['~standard'] } })

export const getAnalysesAnalysisIdHandler = defineHandler({
  param: {
    '~standard': type({
      'analysis-id': type('string')
        .and(/[a-f0-9]+/)
        .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
    })['~standard'],
  },
  response: { '~standard': AnalysisSchema['~standard'] },
})

export const getAnalysesAnalysisIdAlertsHandler = defineHandler({
  param: { '~standard': type({ 'analysis-id': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sarif-version?': 'string',
      'excluded-files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postAnalysesProjectIdHandler = defineHandler({
  param: {
    '~standard': type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      commit: 'string',
      'language?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 10')),
      ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getAnalysesProjectIdCommitsCommitIdHandler = defineHandler({
  param: {
    '~standard': type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'commit-id': 'string',
    })['~standard'],
  },
  response: { '~standard': AnalysisSchema['~standard'] },
})

export const postCodereviewsProjectIdHandler = defineHandler({
  param: {
    '~standard': type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      base: 'string',
      'external-id': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'review-url?': 'string',
      'callback-url?': 'string',
      'callback-secret?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getCodereviewsReviewIdHandler = defineHandler({
  param: { '~standard': type({ 'review-id': 'string' })['~standard'] },
  response: { '~standard': type(CodeReviewSchema).array()['~standard'] },
})

export const getIssuesProjectIdAlertKeyHandler = defineHandler({
  param: {
    '~standard': type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'alert-key': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getOpenapiHandler = defineHandler({ response: { '~standard': type({})['~standard'] } })

export const getOperationsOperationIdHandler = defineHandler({
  param: {
    '~standard': type({
      'operation-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'start?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProjectListSchema['~standard'] },
})

export const postProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      repository: 'string.url',
      'language?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'mode?': "'full' | 'sparse' | 'upload'",
      'commit?': 'string',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'worker-label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getProjectsProjectIdHandler = defineHandler({
  param: {
    '~standard': type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ProjectDetailsSchema['~standard'] },
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: {
    '~standard': type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ProjectDetailsSchema['~standard'] },
})

export const getProjectsProjectIdSettingsAnalysisConfigurationHandler = defineHandler({
  param: {
    '~standard': type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'source?': "'repository' | 'administrator'" })['~standard'] },
})

export const putProjectsProjectIdSettingsAnalysisConfigurationHandler = defineHandler({
  param: {
    '~standard': type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getProjectsProviderOrgNameHandler = defineHandler({
  param: { '~standard': type({ provider: 'string', org: 'string', name: 'string' })['~standard'] },
  response: { '~standard': ProjectDetailsSchema['~standard'] },
})

export const postQueryjobsHandler = defineHandler({
  query: {
    '~standard': type({
      language: 'string',
      'project-id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ).and(type('0 <= unknown[] <= 200')),
      ),
      'projects-list?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getQueryjobsQueryjobIdHandler = defineHandler({
  param: { '~standard': type({ 'queryjob-id': 'string' })['~standard'] },
  response: { '~standard': QueryjobSchema['~standard'] },
})

export const getQueryjobsQueryjobIdResultsHandler = defineHandler({
  param: { '~standard': type({ 'queryjob-id': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': QueryjobResultsOverviewSchema['~standard'] },
})

export const getQueryjobsQueryjobIdResultsProjectIdHandler = defineHandler({
  param: { '~standard': type({ 'queryjob-id': 'string', 'project-id': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nofilter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': QueryjobProjectResultsSchema['~standard'] },
})

export const putSnapshotsUploadsSessionIdHandler = defineHandler({
  param: { '~standard': type({ 'session-id': 'string' })['~standard'] },
})

export const postSnapshotsUploadsSessionIdHandler = defineHandler({
  param: { '~standard': type({ 'session-id': 'string' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteSnapshotsUploadsSessionIdHandler = defineHandler({
  param: { '~standard': type({ 'session-id': 'string' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getSnapshotsProjectIdLanguageHandler = defineHandler({
  param: {
    '~standard': type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      language: 'string',
    })['~standard'],
  },
})

export const postSnapshotsProjectIdLanguageHandler = defineHandler({
  param: {
    '~standard': type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      language: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      commit: 'string',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': UploadSessionSchema['~standard'] },
})

export const getSystemHealthHandler = defineHandler({
  response: { '~standard': HealthSchema['~standard'] },
})

export const getSystemMetricsHandler = defineHandler({
  response: { '~standard': MetricsListSchema['~standard'] },
})

export const getSystemMetricsMetricIdHandler = defineHandler({
  param: { '~standard': type({ 'metric-id': 'string' })['~standard'] },
  response: { '~standard': MetricSchema['~standard'] },
})
