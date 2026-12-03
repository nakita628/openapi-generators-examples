import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LanguageStatsSchema = v.pipe(
  v.partial(
    v.object({
      alerts: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of alerts for this language.'),
        v.metadata({ examples: [628] }),
      ),
      'analysis-date': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the commit was analyzed.'),
      ),
      'commit-date': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time of the commit.'),
      ),
      'commit-id': v.pipe(
        v.string(),
        v.description(
          'The latest successfully analyzed commit for the language. All statistics refer to this commit.',
        ),
        v.metadata({ examples: ['04d7a2300feec9bbcc48185e370e3b5d3ae4da9d'] }),
      ),
      language: v.pipe(
        v.string(),
        v.description('The short name for the language.'),
        v.metadata({ examples: ['javascript'] }),
      ),
      lines: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of lines of code for this language.'),
        v.metadata({ examples: [133298] }),
      ),
      status: v.pipe(
        v.picklist(['success', 'failure', 'pending']),
        v.description('The status of the analysis of this language.'),
        v.metadata({ examples: ['success'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        alerts: 628,
        'analysis-date': '2000-01-23T04:56:07.000+00:00',
        'commit-date': '2000-01-23T04:56:07.000+00:00',
        'commit-id': '04d7a2300feec9bbcc48185e370e3b5d3ae4da9d',
        language: 'javascript',
        lines: 133298,
        status: 'success',
      },
    ],
  }),
)

export type LanguageStats = v.InferOutput<typeof LanguageStatsSchema>

export const ProjectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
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
        v.description('The numeric identifier of the project.'),
        v.metadata({ examples: [1234567] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The display name of the project.'),
        v.metadata({ examples: ['Apache Commons IO'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The full URL of the project on LGTM.'),
        v.metadata({ examples: ['https://lgtm.example.com/projects/g/apache/commons-io'] }),
      ),
      'url-identifier': v.pipe(
        v.string(),
        v.description('The URL identifier of the project.'),
        v.metadata({ examples: ['g/apache/commons-io'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        id: 1234567,
        name: 'Apache Commons IO',
        url: 'https://lgtm.example.com/projects/g/apache/commons-io',
        'url-identifier': 'g/apache/commons-io',
      },
    ],
  }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const AnalysisSchema = v.pipe(
  v.partial(
    v.object({
      'commit-id': v.pipe(
        v.string(),
        v.description(
          'The commit identifier.\nThe commit identifier is included only if the same commit was successfully analyzed for all languages. A detailed breakdown of which commit was analyzed for each language is provided in the `languages` property.\n',
        ),
        v.metadata({ examples: ['04d7a2300feec9bbcc48185e370e3b5d3ae4da9d'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The analysis identifier.'),
        v.metadata({ examples: ['2e65208b2f1872634132566a1a0ce6392407297c'] }),
      ),
      languages: v.pipe(v.array(LanguageStatsSchema), v.description('Per-language information.')),
      'log-url': v.pipe(
        v.string(),
        v.description('A page on LGTM to view the logs for this analysis.'),
        v.metadata({
          examples: [
            'https://lgtm.example.com/projects/g/yarnpkg/yarn/logs/analysis/2e65208b2f1872634132566a1a0ce6392407297c',
          ],
        }),
      ),
      project: ProjectSchema,
      'results-url': v.pipe(
        v.string(),
        v.description('A page on LGTM to view the results of this analysis.'),
        v.metadata({
          examples: [
            'https://lgtm.example.com/projects/g/yarnpkg/yarn/analysis/2e65208b2f1872634132566a1a0ce6392407297c/files',
          ],
        }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        'commit-id': '04d7a2300feec9bbcc48185e370e3b5d3ae4da9d',
        id: '2e65208b2f1872634132566a1a0ce6392407297c',
        languages: [
          {
            alerts: 628,
            'analysis-date': '2000-01-23T04:56:07.000+00:00',
            'commit-date': '2000-01-23T04:56:07.000+00:00',
            'commit-id': '04d7a2300feec9bbcc48185e370e3b5d3ae4da9d',
            language: 'javascript',
            lines: 133298,
            status: 'success',
          },
          {
            alerts: 628,
            'analysis-date': '2000-01-23T04:56:07.000+00:00',
            'commit-date': '2000-01-23T04:56:07.000+00:00',
            'commit-id': '04d7a2300feec9bbcc48185e370e3b5d3ae4da9d',
            language: 'javascript',
            lines: 133298,
            status: 'success',
          },
        ],
        'log-url':
          'https://lgtm.example.com/projects/g/yarnpkg/yarn/logs/analysis/2e65208b2f1872634132566a1a0ce6392407297c',
        project: {
          id: 1234567,
          name: 'Apache Commons IO',
          url: 'https://lgtm.example.com/projects/g/apache/commons-io',
          'url-identifier': 'g/apache/commons-io',
        },
        'results-url':
          'https://lgtm.example.com/projects/g/yarnpkg/yarn/analysis/2e65208b2f1872634132566a1a0ce6392407297c/files',
      },
    ],
  }),
)

export type Analysis = v.InferOutput<typeof AnalysisSchema>

export const QueryPropertiesSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The `@id` of the query.'),
      v.metadata({ examples: ['js/incomplete-sanitization'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The `@name` of the query.'),
      v.metadata({ examples: ['Incomplete string escaping or encoding'] }),
    ),
    severity: v.pipe(
      v.string(),
      v.description('The severity of the query.'),
      v.metadata({ examples: ['warning'] }),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description('The `@tags` associated with the query.'),
      v.metadata({ examples: [['correctness', 'security', 'external/cwe/cwe-116']] }),
    ),
  }),
)

export type QueryProperties = v.InferOutput<typeof QueryPropertiesSchema>

export const QuerySchema = v.partial(
  v.object({
    id: v.pipe(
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
      v.description('The numeric identifier of the query.'),
      v.metadata({ examples: [10000] }),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        'The [language code](https://lgtm.com/help/lgtm/analysis-faqs#which-languages-are-supported) of the query.',
      ),
      v.metadata({ examples: ['javascript'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The `@name` of the query.'),
      v.metadata({ examples: ['Incomplete string escaping or encoding'], deprecated: true }),
    ),
    pack: v.pipe(
      v.string(),
      v.description('The name of the query pack that contains the query.'),
      v.metadata({ examples: ['com.lgtm/javascript-queries'] }),
    ),
    properties: QueryPropertiesSchema,
    url: v.pipe(
      v.string(),
      v.description('A page on LGTM to view the details of the query.'),
      v.metadata({ examples: ['https://lgtm.example.com/rules/1000774/'] }),
    ),
  }),
)

export type Query = v.InferOutput<typeof QuerySchema>

export const CodereviewAlertsSchema = v.partial(
  v.object({
    fixed: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of alerts fixed by the patch for this query.'),
      v.metadata({ examples: [1] }),
    ),
    new: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of alerts introduced by the patch for this query.'),
      v.metadata({ examples: [0] }),
    ),
    query: QuerySchema,
  }),
)

export type CodereviewAlerts = v.InferOutput<typeof CodereviewAlertsSchema>

export const CodereviewLanguagesSchema = v.partial(
  v.object({
    alerts: v.pipe(
      v.array(CodereviewAlertsSchema),
      v.description('The list of added and fixed alerts per query for this language.'),
    ),
    fixed: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of alerts fixed by the patch for this language.'),
      v.metadata({ examples: [1] }),
    ),
    language: v.pipe(
      v.string(),
      v.description('The language analyzed.'),
      v.metadata({ examples: ['javascript'] }),
    ),
    new: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of alerts introduced by the patch for this language.'),
      v.metadata({ examples: [0] }),
    ),
    status: v.pipe(
      v.picklist(['pending', 'failure', 'success']),
      v.description('The status for analysis of this language.'),
      v.metadata({ examples: ['success'] }),
    ),
    'status-message': v.pipe(
      v.string(),
      v.description(
        'The current state of analysis of this langauge. When available, a summary of analysis results.',
      ),
      v.metadata({ examples: ['1 fixed alert'] }),
    ),
  }),
)

export type CodereviewLanguages = v.InferOutput<typeof CodereviewLanguagesSchema>

export const CodeReviewSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The identifier for the review.'),
        v.metadata({ examples: ['b45e291e7033460949ec986153c5416d22157d3e'] }),
      ),
      languages: v.pipe(
        v.array(CodereviewLanguagesSchema),
        v.description('Detailed information for each language analyzed.'),
      ),
      'results-url': v.pipe(
        v.string(),
        v.description('A page on LGTM to view the status and results of this code review.'),
        v.metadata({
          examples: [
            'https://lgtm.example.com/projects/g/yarnpkg/yarn/rev/pr-b45e291e7033460949ec986153c5416d22157d3e',
          ],
        }),
      ),
      status: v.pipe(
        v.picklist(['pending', 'failure', 'success']),
        v.description('The status of the code review.'),
        v.metadata({ examples: ['success'] }),
      ),
      'status-message': v.pipe(
        v.string(),
        v.description('A summary of the current status of the code review.'),
        v.metadata({ examples: ['Analysis succeeded'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        id: 'b45e291e7033460949ec986153c5416d22157d3e',
        languages: [
          {
            alerts: [
              { fixed: 1, new: 0, query: { name: 'Incomplete string escaping or encoding' } },
            ],
            fixed: 1,
            language: 'javascript',
            new: 0,
            status: 'success',
            'status-message': '1 fixed alert',
          },
        ],
        'results-url':
          'https://lgtm.example.com/projects/g/yarnpkg/yarn/rev/pr-b45e291e7033460949ec986153c5416d22157d3e',
        status: 'success',
        'status-message': 'Analysis succeeded',
      },
    ],
  }),
)

export type CodeReview = v.InferOutput<typeof CodeReviewSchema>

type HealthType = {
  description?: string | undefined
  details?: { [key: string]: HealthType } | undefined
  status?: 'UNKNOWN' | 'UP' | 'DOWN' | undefined
}

export const HealthSchema: v.GenericSchema<HealthType> = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('A description of the status of the service.')),
      details: v.pipe(
        v.record(
          v.string(),
          v.lazy(() => HealthSchema),
        ),
        v.description(
          'Details of the health of the service. This contains information about the status of the components on which the service depends.',
        ),
      ),
      status: v.pipe(
        v.picklist(['UNKNOWN', 'UP', 'DOWN']),
        v.description('The status of the service.'),
        v.metadata({ examples: ['UP'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ description: 'description', details: {}, status: 'UP' }] }),
)

export type Health = v.InferOutput<typeof HealthSchema>

export const MeasurementSchema = v.pipe(
  v.partial(
    v.object({
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this metric was computed.'),
      ),
      value: v.pipe(
        v.number(),
        v.description('The value of this metric at the timestamp reported.'),
      ),
    }),
  ),
  v.metadata({
    examples: [{ timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 }],
  }),
)

export type Measurement = v.InferOutput<typeof MeasurementSchema>

export const MetricSchema = v.pipe(
  v.partial(
    v.object({
      measurements: v.pipe(
        v.array(MeasurementSchema),
        v.description('A time series of values taken by the metric at different timestamps.'),
      ),
      'metric-id': v.pipe(
        v.string(),
        v.description('The identifier by which this metric is referenced in the API.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        measurements: [
          { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
          { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
        ],
        'metric-id': 'metric-id',
      },
    ],
  }),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const MetricNameSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('The name by which the metric is listed in the user interface.'),
      ),
      'metric-id': v.pipe(
        v.string(),
        v.description('The identifier by which this metric is referenced in the API.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ description: 'description', 'metric-id': 'metric-id' }] }),
)

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const MetricsListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(MetricNameSchema),
        v.description('The list of names and identifiers by which the metrics are referenced.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        data: [
          { description: 'description', 'metric-id': 'metric-id' },
          { description: 'description', 'metric-id': 'metric-id' },
        ],
      },
    ],
  }),
)

export type MetricsList = v.InferOutput<typeof MetricsListSchema>

export const QueryjobStatsSchema = v.pipe(
  v.partial(
    v.object({
      failed: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of projects for which the query failed.'),
        v.metadata({ examples: [1] }),
      ),
      pending: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of projects scheduled for execution but pending. For very large jobs, not all projects are scheduled at the same time. Therefore, this number might increase as more projects are scheduled. This means that `successful + failed + pending` might be smaller than the total number of project that will be analyzed.\n',
        ),
        v.metadata({ examples: [1] }),
      ),
      'success-with-result': v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of projects for which the query returned results.'),
        v.metadata({ examples: [3] }),
      ),
      'success-without-result': v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of projects for which the query was successful but returned no results.',
        ),
        v.metadata({ examples: [5] }),
      ),
      successful: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of projects for which the query completed succesfully. These are broken down further between the ones that have results (`success-with-result`) and the ones that do not (`success-without-result`): `successful = success-with-result + success-without-result`.\n',
        ),
        v.metadata({ examples: [8] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        failed: 1,
        pending: 1,
        'success-with-result': 3,
        'success-without-result': 5,
        successful: 8,
      },
    ],
  }),
)

export type QueryjobStats = v.InferOutput<typeof QueryjobStatsSchema>

export const QueryjobSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The identifier for the QueryJob.'),
        v.metadata({ examples: ['b45e291e7033460949ec986153c5416d22157d3e'] }),
      ),
      'result-url': v.pipe(
        v.string(),
        v.description('URL to view the result of the query job.'),
        v.metadata({
          examples: ['https://lgtm.com/api/v1.0/query/b45e291e7033460949ec986153c5416d22157d3e'],
        }),
      ),
      stats: QueryjobStatsSchema,
    }),
  ),
  v.metadata({
    examples: [
      {
        id: 'b45e291e7033460949ec986153c5416d22157d3e',
        'result-url': 'https://lgtm.com/api/v1.0/query/b45e291e7033460949ec986153c5416d22157d3e',
        stats: {
          failed: 1,
          pending: 1,
          'success-with-result': 3,
          'success-without-result': 5,
          successful: 8,
        },
      },
    ],
  }),
)

export type Queryjob = v.InferOutput<typeof QueryjobSchema>

export const UploadSessionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The identifier of the upload session'),
        v.metadata({
          examples: ['0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d'],
        }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL for uploading file content.'),
        v.metadata({
          examples: [
            'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
          ],
        }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        id: '0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
        url: 'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
      },
    ],
  }),
)

export type UploadSession = v.InferOutput<typeof UploadSessionSchema>

export const OperationSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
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
        v.description('The identifier for the operation.'),
        v.metadata({ examples: [7654321] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['pending', 'done']),
        v.description('Status of the operation.'),
        v.metadata({ examples: ['pending'] }),
      ),
    ),
    'task-result': v.optional(v.union([AnalysisSchema, CodeReviewSchema, QueryjobSchema])),
    'task-result-url': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL for the result of the task. For some operations, included only on completion.',
        ),
        v.metadata({
          examples: [
            'https://lgtm.example.com/api/v1.0/codereviews/b45e291e7033460949ec986153c5416d22157d3e',
          ],
        }),
      ),
    ),
    'task-type': v.picklist(['analysis', 'codereview', 'queryjob']),
    uploads: v.optional(v.record(v.string(), UploadSessionSchema)),
  }),
  v.metadata({
    examples: [
      {
        id: 7654321,
        status: 'pending',
        'task-result': '',
        'task-result-url':
          'https://lgtm.example.com/api/v1.0/codereviews/b45e291e7033460949ec986153c5416d22157d3e',
        'task-type': 'analysis',
        uploads: {
          key: {
            id: '0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
            url: 'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
          },
        },
      },
    ],
  }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ProjectLanguageStatsSchema = v.intersect([
  LanguageStatsSchema,
  v.partial(
    v.object({
      grade: v.pipe(
        v.picklist(['A+', 'A', 'B', 'C', 'D', 'E']),
        v.description('The grade of the code for this language.'),
        v.metadata({ examples: ['A+'] }),
      ),
    }),
  ),
])

export type ProjectLanguageStats = v.InferOutput<typeof ProjectLanguageStatsSchema>

export const ProjectDetailsSchema = v.intersect([
  ProjectSchema,
  v.partial(
    v.object({
      languages: v.pipe(
        v.array(ProjectLanguageStatsSchema),
        v.description('Per-language information.'),
      ),
    }),
  ),
])

export type ProjectDetails = v.InferOutput<typeof ProjectDetailsSchema>

export const ProjectListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(ProjectSchema), v.description('A single page of projects.')),
      nextPageUrl: v.pipe(
        v.string(),
        v.description(
          'The URL to retrieve the next page of projects. Omitted if there is no next page.',
        ),
        v.metadata({
          examples: [
            'https://lgtm.example.com/api/v1.0/projects?start=AVAIySnWtmGBpZjIb27kbrqB2uK2HIU0Zk9Sfh19ya8nxzA4GE5bv9LxVPSjQCwHKThqAADNvp17WuWBuBe8901G-ryeA2tLD6JZh8lue2IM0EuqsqB9Wk5BAM6T0lEnXA',
          ],
        }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        data: [
          {
            id: 1234567,
            name: 'Apache Commons IO',
            url: 'https://lgtm.example.com/projects/g/apache/commons-io',
            'url-identifier': 'g/apache/commons-io',
          },
          {
            id: 1234567,
            name: 'Apache Commons IO',
            url: 'https://lgtm.example.com/projects/g/apache/commons-io',
            'url-identifier': 'g/apache/commons-io',
          },
        ],
        nextPageUrl:
          'https://lgtm.example.com/api/v1.0/projects?start=AVAIySnWtmGBpZjIb27kbrqB2uK2HIU0Zk9Sfh19ya8nxzA4GE5bv9LxVPSjQCwHKThqAADNvp17WuWBuBe8901G-ryeA2tLD6JZh8lue2IM0EuqsqB9Wk5BAM6T0lEnXA',
      },
    ],
  }),
)

export type ProjectList = v.InferOutput<typeof ProjectListSchema>

export const QueryResultEntrySchema = v.partial(
  v.object({
    file: v.string(),
    line: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.pipe(v.string(), v.url()),
    value: v.string(),
  }),
)

export type QueryResultEntry = v.InferOutput<typeof QueryResultEntrySchema>

export const QueryjobProjectResultsSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(v.array(v.string()), v.description('Columns returned by the query.')),
      data: v.pipe(
        v.array(v.array(QueryResultEntrySchema)),
        v.description('Results of the query divided by row.'),
      ),
      next: v.pipe(
        v.string(),
        v.description('URL for retrieving the next part of the results (if applicable).'),
      ),
      project: ProjectSchema,
    }),
  ),
  v.metadata({
    examples: [
      {
        columns: ['Column A', 'Column B'],
        data: [
          [
            {
              file: '/path/to/file.txt',
              line: 100,
              url: 'https://lgtm.example.com/projects/g/apache/commons-io/snapshot/271554d09bb63cb546aa5151916588c320533395/files/path/to/file.txt#L100',
              value: 'Alert 1',
            },
            { value: 'Value B' },
          ],
        ],
        next: 'https://lgtm.example.com/api/v1.0/queryjobs/results/1234567?start=AXBe&limit=100',
        project: {
          id: 1234567,
          name: 'Apache Commons IO',
          url: 'https://lgtm.example.com/projects/g/apache/commons-io',
          'url-identifier': 'g/apache/commons-io',
        },
      },
    ],
  }),
)

export type QueryjobProjectResults = v.InferOutput<typeof QueryjobProjectResultsSchema>

export const QueryjobResultsOverviewEntrySchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('Error message. Only applies if `status` is `error`.')),
    external: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Number of results that refer to elements outside the source tree (e.g., libraries). Only applies if `status` is `success`.',
      ),
      v.metadata({ examples: [10] }),
    ),
    internal: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Number of results that refer to elements within the source tree. Only applies if `status` is `success`.',
      ),
      v.metadata({ examples: [1] }),
    ),
    project: ProjectSchema,
    status: v.pipe(
      v.picklist(['success', 'error']),
      v.description('Describes whether the query was sucessfully executed against the project.'),
      v.metadata({ examples: ['success'] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Number of results returned by the query. This is broken down further into `internal` and `external` results. Only applies if `status` is `success`.\n',
      ),
      v.metadata({ examples: [11] }),
    ),
  }),
)

export type QueryjobResultsOverviewEntry = v.InferOutput<typeof QueryjobResultsOverviewEntrySchema>

export const QueryjobResultsOverviewSchema = v.pipe(
  v.partial(v.object({ data: v.array(QueryjobResultsOverviewEntrySchema), next: v.string() })),
  v.metadata({
    examples: [
      {
        data: [
          {
            project: {
              id: 1234567,
              name: 'Apache Commons IO',
              url: 'https://lgtm.example.com/projects/g/apache/commons-io',
              'url-identifier': 'g/apache/commons-io',
            },
            results: 10,
            status: 'success',
          },
          {
            error: 'Generic Error',
            project: {
              id: 42530,
              name: 'Apache Maven',
              url: 'https://lgtm.example.com/projects/g/apache/maven',
              'url-identifier': 'g/apache/maven',
            },
            status: 'error',
          },
        ],
        next: 'https://lgtm.example.com/api/v1.0/queryjobs/2123/results?start=AXBe',
      },
    ],
  }),
)

export type QueryjobResultsOverview = v.InferOutput<typeof QueryjobResultsOverviewSchema>

export const VersionSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('The version number of the API.'),
        v.metadata({ examples: ['1.0'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ apiVersion: '1.0' }] }),
)

export type Version = v.InferOutput<typeof VersionSchema>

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

export const getHandler = defineHandler({ response: VersionSchema })

export const getAnalysesAnalysisIdHandler = defineHandler({
  param: v.object({ 'analysis-id': v.pipe(v.string(), v.regex(/[a-f0-9]+/), v.codePoints(40)) }),
  response: AnalysisSchema,
})

export const getAnalysesAnalysisIdAlertsHandler = defineHandler({
  param: v.object({ 'analysis-id': v.string() }),
  query: v.object({
    'sarif-version': v.optional(v.string()),
    'excluded-files': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.union([v.pipe(v.object({}), v.metadata({ deprecated: true })), v.object({})]),
})

export const postAnalysesProjectIdHandler = defineHandler({
  param: v.object({
    'project-id': v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    commit: v.string(),
    language: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.maxLength(10),
      ),
    ),
  }),
  response: OperationSchema,
})

export const getAnalysesProjectIdCommitsCommitIdHandler = defineHandler({
  param: v.object({
    'project-id': v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    'commit-id': v.string(),
  }),
  response: AnalysisSchema,
})

export const postCodereviewsProjectIdHandler = defineHandler({
  param: v.object({
    'project-id': v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    base: v.string(),
    'external-id': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    'review-url': v.optional(v.string()),
    'callback-url': v.optional(v.string()),
    'callback-secret': v.optional(v.string()),
  }),
  response: OperationSchema,
})

export const getCodereviewsReviewIdHandler = defineHandler({
  param: v.object({ 'review-id': v.string() }),
  response: v.array(CodeReviewSchema),
})

export const getIssuesProjectIdAlertKeyHandler = defineHandler({
  param: v.object({
    'project-id': v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    'alert-key': v.string(),
  }),
  response: v.object({}),
})

export const getOpenapiHandler = defineHandler({ response: v.object({}) })

export const getOperationsOperationIdHandler = defineHandler({
  param: v.object({
    'operation-id': v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: OperationSchema,
})

export const getProjectsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    start: v.optional(v.string()),
  }),
  response: ProjectListSchema,
})

export const postProjectsHandler = defineHandler({
  query: v.object({
    repository: v.pipe(v.string(), v.url()),
    language: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    mode: v.optional(v.picklist(['full', 'sparse', 'upload'])),
    commit: v.optional(v.string()),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'worker-label': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: OperationSchema,
})

export const getProjectsProjectIdHandler = defineHandler({
  param: v.object({
    'project-id': v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
  }),
  response: ProjectDetailsSchema,
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: v.object({
    'project-id': v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
  }),
  response: ProjectDetailsSchema,
})

export const getProjectsProjectIdSettingsAnalysisConfigurationHandler = defineHandler({
  param: v.object({
    'project-id': v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ source: v.picklist(['repository', 'administrator']) })),
})

export const putProjectsProjectIdSettingsAnalysisConfigurationHandler = defineHandler({
  param: v.object({
    'project-id': v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getProjectsProviderOrgNameHandler = defineHandler({
  param: v.object({ provider: v.string(), org: v.string(), name: v.string() }),
  response: ProjectDetailsSchema,
})

export const postQueryjobsHandler = defineHandler({
  query: v.object({
    language: v.string(),
    'project-id': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.minLength(0),
        v.maxLength(200),
      ),
    ),
    'projects-list': v.optional(v.string()),
  }),
  response: OperationSchema,
})

export const getQueryjobsQueryjobIdHandler = defineHandler({
  param: v.object({ 'queryjob-id': v.string() }),
  response: QueryjobSchema,
})

export const getQueryjobsQueryjobIdResultsHandler = defineHandler({
  param: v.object({ 'queryjob-id': v.string() }),
  query: v.object({
    start: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    filter: v.optional(v.string()),
  }),
  response: QueryjobResultsOverviewSchema,
})

export const getQueryjobsQueryjobIdResultsProjectIdHandler = defineHandler({
  param: v.object({ 'queryjob-id': v.string(), 'project-id': v.string() }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    nofilter: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: QueryjobProjectResultsSchema,
})

export const putSnapshotsUploadsSessionIdHandler = defineHandler({
  param: v.object({ 'session-id': v.string() }),
})

export const postSnapshotsUploadsSessionIdHandler = defineHandler({
  param: v.object({ 'session-id': v.string() }),
  response: OperationSchema,
})

export const deleteSnapshotsUploadsSessionIdHandler = defineHandler({
  param: v.object({ 'session-id': v.string() }),
  response: OperationSchema,
})

export const getSnapshotsProjectIdLanguageHandler = defineHandler({
  param: v.object({
    'project-id': v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    language: v.string(),
  }),
})

export const postSnapshotsProjectIdLanguageHandler = defineHandler({
  param: v.object({
    'project-id': v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    language: v.string(),
  }),
  query: v.object({
    commit: v.string(),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: UploadSessionSchema,
})

export const getSystemHealthHandler = defineHandler({ response: HealthSchema })

export const getSystemMetricsHandler = defineHandler({ response: MetricsListSchema })

export const getSystemMetricsMetricIdHandler = defineHandler({
  param: v.object({ 'metric-id': v.string() }),
  response: MetricSchema,
})
