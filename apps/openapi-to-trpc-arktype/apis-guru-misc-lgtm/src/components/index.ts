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

export type LanguageStatsSchema = typeof LanguageStatsSchema.infer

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

export type ProjectSchema = typeof ProjectSchema.infer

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

export type AnalysisSchema = typeof AnalysisSchema.infer

export const QueryPropertiesSchema = type({
  'id?': type('string').describe('The `@id` of the query.'),
  'name?': type('string').describe('The `@name` of the query.'),
  'severity?': type('string').describe('The severity of the query.'),
  'tags?': type('string[]').describe('The `@tags` associated with the query.'),
})

export type QueryPropertiesSchema = typeof QueryPropertiesSchema.infer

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

export type QuerySchema = typeof QuerySchema.infer

export const CodereviewAlertsSchema = type({
  'fixed?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of alerts fixed by the patch for this query.',
  ),
  'new?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of alerts introduced by the patch for this query.',
  ),
  'query?': QuerySchema,
})

export type CodereviewAlertsSchema = typeof CodereviewAlertsSchema.infer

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

export type CodereviewLanguagesSchema = typeof CodereviewLanguagesSchema.infer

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

export type CodeReviewSchema = typeof CodeReviewSchema.infer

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

export type HealthSchema = typeof HealthSchema.infer

export const MeasurementSchema = type({
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this metric was computed.'),
  'value?': type('number').describe('The value of this metric at the timestamp reported.'),
})

export type MeasurementSchema = typeof MeasurementSchema.infer

export const MetricSchema = type({
  'measurements?': type(MeasurementSchema)
    .array()
    .describe('A time series of values taken by the metric at different timestamps.'),
  'metric-id?': type('string').describe(
    'The identifier by which this metric is referenced in the API.',
  ),
})

export type MetricSchema = typeof MetricSchema.infer

export const MetricNameSchema = type({
  'description?': type('string').describe(
    'The name by which the metric is listed in the user interface.',
  ),
  'metric-id?': type('string').describe(
    'The identifier by which this metric is referenced in the API.',
  ),
})

export type MetricNameSchema = typeof MetricNameSchema.infer

export const MetricsListSchema = type({
  'data?': type(MetricNameSchema)
    .array()
    .describe('The list of names and identifiers by which the metrics are referenced.'),
})

export type MetricsListSchema = typeof MetricsListSchema.infer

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

export type QueryjobStatsSchema = typeof QueryjobStatsSchema.infer

export const QueryjobSchema = type({
  'id?': type('string').describe('The identifier for the QueryJob.'),
  'result-url?': type('string').describe('URL to view the result of the query job.'),
  'stats?': QueryjobStatsSchema,
})

export type QueryjobSchema = typeof QueryjobSchema.infer

export const UploadSessionSchema = type({
  'id?': type('string').describe('The identifier of the upload session'),
  'url?': type('string.url').describe('The URL for uploading file content.'),
})

export type UploadSessionSchema = typeof UploadSessionSchema.infer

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

export type OperationSchema = typeof OperationSchema.infer

export const ProjectLanguageStatsSchema = type(LanguageStatsSchema).and(
  type({
    'grade?': type("'A+' | 'A' | 'B' | 'C' | 'D' | 'E'").describe(
      'The grade of the code for this language.',
    ),
  }),
)

export type ProjectLanguageStatsSchema = typeof ProjectLanguageStatsSchema.infer

export const ProjectDetailsSchema = type(ProjectSchema).and(
  type({
    'languages?': type(ProjectLanguageStatsSchema).array().describe('Per-language information.'),
  }),
)

export type ProjectDetailsSchema = typeof ProjectDetailsSchema.infer

export const ProjectListSchema = type({
  'data?': type(ProjectSchema).array().describe('A single page of projects.'),
  'nextPageUrl?': type('string').describe(
    'The URL to retrieve the next page of projects. Omitted if there is no next page.',
  ),
})

export type ProjectListSchema = typeof ProjectListSchema.infer

export const QueryResultEntrySchema = type({
  'file?': 'string',
  'line?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string.url',
  'value?': 'string',
})

export type QueryResultEntrySchema = typeof QueryResultEntrySchema.infer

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

export type QueryjobProjectResultsSchema = typeof QueryjobProjectResultsSchema.infer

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

export type QueryjobResultsOverviewEntrySchema = typeof QueryjobResultsOverviewEntrySchema.infer

export const QueryjobResultsOverviewSchema = type({
  'data?': type(QueryjobResultsOverviewEntrySchema).array(),
  'next?': 'string',
})

export type QueryjobResultsOverviewSchema = typeof QueryjobResultsOverviewSchema.infer

export const VersionSchema = type({
  'apiVersion?': type('string').describe('The version number of the API.'),
})

export type VersionSchema = typeof VersionSchema.infer
