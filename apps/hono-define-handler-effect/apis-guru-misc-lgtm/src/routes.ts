import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const LanguageStatsSchema = Schema.Struct({
  alerts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of alerts for this language.',
      jsonSchemaExamples: [628],
    }),
  ),
  'analysis-date': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time the commit was analyzed.' }),
  ),
  'commit-date': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time of the commit.' }),
  ),
  'commit-id': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The latest successfully analyzed commit for the language. All statistics refer to this commit.',
      jsonSchemaExamples: ['04d7a2300feec9bbcc48185e370e3b5d3ae4da9d'],
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The short name for the language.',
      jsonSchemaExamples: ['javascript'],
    }),
  ),
  lines: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of lines of code for this language.',
      jsonSchemaExamples: [133298],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['success', 'failure', 'pending']).annotate({
      description: 'The status of the analysis of this language.',
      jsonSchemaExamples: ['success'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type LanguageStats = Schema.Schema.Type<typeof LanguageStatsSchema>

export const ProjectSchema = Schema.Struct({
  id: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The numeric identifier of the project.',
        jsonSchemaExamples: [1234567],
      }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the project.',
      jsonSchemaExamples: ['Apache Commons IO'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full URL of the project on LGTM.',
      jsonSchemaExamples: ['https://lgtm.example.com/projects/g/apache/commons-io'],
    }),
  ),
  'url-identifier': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL identifier of the project.',
      jsonSchemaExamples: ['g/apache/commons-io'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      id: 1234567,
      name: 'Apache Commons IO',
      url: 'https://lgtm.example.com/projects/g/apache/commons-io',
      'url-identifier': 'g/apache/commons-io',
    },
  ],
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const AnalysisSchema = Schema.Struct({
  'commit-id': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The commit identifier.\nThe commit identifier is included only if the same commit was successfully analyzed for all languages. A detailed breakdown of which commit was analyzed for each language is provided in the `languages` property.\n',
      jsonSchemaExamples: ['04d7a2300feec9bbcc48185e370e3b5d3ae4da9d'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The analysis identifier.',
      jsonSchemaExamples: ['2e65208b2f1872634132566a1a0ce6392407297c'],
    }),
  ),
  languages: Schema.optionalKey(
    Schema.Array(LanguageStatsSchema).annotate({ description: 'Per-language information.' }),
  ),
  'log-url': Schema.optionalKey(
    Schema.String.annotate({
      description: 'A page on LGTM to view the logs for this analysis.',
      jsonSchemaExamples: [
        'https://lgtm.example.com/projects/g/yarnpkg/yarn/logs/analysis/2e65208b2f1872634132566a1a0ce6392407297c',
      ],
    }),
  ),
  project: Schema.optionalKey(ProjectSchema),
  'results-url': Schema.optionalKey(
    Schema.String.annotate({
      description: 'A page on LGTM to view the results of this analysis.',
      jsonSchemaExamples: [
        'https://lgtm.example.com/projects/g/yarnpkg/yarn/analysis/2e65208b2f1872634132566a1a0ce6392407297c/files',
      ],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type Analysis = Schema.Schema.Type<typeof AnalysisSchema>

export const QueryPropertiesSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `@id` of the query.',
      jsonSchemaExamples: ['js/incomplete-sanitization'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `@name` of the query.',
      jsonSchemaExamples: ['Incomplete string escaping or encoding'],
    }),
  ),
  severity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The severity of the query.',
      jsonSchemaExamples: ['warning'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The `@tags` associated with the query.',
      jsonSchemaExamples: [['correctness', 'security', 'external/cwe/cwe-116']],
    }),
  ),
})

export type QueryProperties = Schema.Schema.Type<typeof QueryPropertiesSchema>

export const QuerySchema = Schema.Struct({
  id: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The numeric identifier of the query.',
        jsonSchemaExamples: [10000],
      }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [language code](https://lgtm.com/help/lgtm/analysis-faqs#which-languages-are-supported) of the query.',
      jsonSchemaExamples: ['javascript'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `@name` of the query.',
      jsonSchemaExamples: ['Incomplete string escaping or encoding'],
      jsonSchemaDeprecated: true,
    }),
  ),
  pack: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the query pack that contains the query.',
      jsonSchemaExamples: ['com.lgtm/javascript-queries'],
    }),
  ),
  properties: Schema.optionalKey(QueryPropertiesSchema),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A page on LGTM to view the details of the query.',
      jsonSchemaExamples: ['https://lgtm.example.com/rules/1000774/'],
    }),
  ),
})

export type Query = Schema.Schema.Type<typeof QuerySchema>

export const CodereviewAlertsSchema = Schema.Struct({
  fixed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of alerts fixed by the patch for this query.',
      jsonSchemaExamples: [1],
    }),
  ),
  new: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of alerts introduced by the patch for this query.',
      jsonSchemaExamples: [0],
    }),
  ),
  query: Schema.optionalKey(QuerySchema),
})

export type CodereviewAlerts = Schema.Schema.Type<typeof CodereviewAlertsSchema>

export const CodereviewLanguagesSchema = Schema.Struct({
  alerts: Schema.optionalKey(
    Schema.Array(CodereviewAlertsSchema).annotate({
      description: 'The list of added and fixed alerts per query for this language.',
    }),
  ),
  fixed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of alerts fixed by the patch for this language.',
      jsonSchemaExamples: [1],
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The language analyzed.',
      jsonSchemaExamples: ['javascript'],
    }),
  ),
  new: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of alerts introduced by the patch for this language.',
      jsonSchemaExamples: [0],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'failure', 'success']).annotate({
      description: 'The status for analysis of this language.',
      jsonSchemaExamples: ['success'],
    }),
  ),
  'status-message': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current state of analysis of this langauge. When available, a summary of analysis results.',
      jsonSchemaExamples: ['1 fixed alert'],
    }),
  ),
})

export type CodereviewLanguages = Schema.Schema.Type<typeof CodereviewLanguagesSchema>

export const CodeReviewSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the review.',
      jsonSchemaExamples: ['b45e291e7033460949ec986153c5416d22157d3e'],
    }),
  ),
  languages: Schema.optionalKey(
    Schema.Array(CodereviewLanguagesSchema).annotate({
      description: 'Detailed information for each language analyzed.',
    }),
  ),
  'results-url': Schema.optionalKey(
    Schema.String.annotate({
      description: 'A page on LGTM to view the status and results of this code review.',
      jsonSchemaExamples: [
        'https://lgtm.example.com/projects/g/yarnpkg/yarn/rev/pr-b45e291e7033460949ec986153c5416d22157d3e',
      ],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'failure', 'success']).annotate({
      description: 'The status of the code review.',
      jsonSchemaExamples: ['success'],
    }),
  ),
  'status-message': Schema.optionalKey(
    Schema.String.annotate({
      description: 'A summary of the current status of the code review.',
      jsonSchemaExamples: ['Analysis succeeded'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      id: 'b45e291e7033460949ec986153c5416d22157d3e',
      languages: [
        {
          alerts: [{ fixed: 1, new: 0, query: { name: 'Incomplete string escaping or encoding' } }],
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
})

export type CodeReview = Schema.Schema.Type<typeof CodeReviewSchema>

type HealthType = {
  description?: string
  details?: { [key: string]: HealthType }
  status?: 'UNKNOWN' | 'UP' | 'DOWN'
}

export const HealthSchema: Schema.Codec<HealthType, unknown> = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the status of the service.' }),
  ),
  details: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.suspend(() => HealthSchema),
    ).annotate({
      description:
        'Details of the health of the service. This contains information about the status of the components on which the service depends.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'UP', 'DOWN']).annotate({
      description: 'The status of the service.',
      jsonSchemaExamples: ['UP'],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ description: 'description', details: {}, status: 'UP' }] })

export type Health = Schema.Schema.Type<typeof HealthSchema>

export const MeasurementSchema = Schema.Struct({
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when this metric was computed.' }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The value of this metric at the timestamp reported.' }),
  ),
}).annotate({
  jsonSchemaExamples: [{ timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 }],
})

export type Measurement = Schema.Schema.Type<typeof MeasurementSchema>

export const MetricSchema = Schema.Struct({
  measurements: Schema.optionalKey(
    Schema.Array(MeasurementSchema).annotate({
      description: 'A time series of values taken by the metric at different timestamps.',
    }),
  ),
  'metric-id': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier by which this metric is referenced in the API.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      measurements: [
        { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
        { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
      ],
      'metric-id': 'metric-id',
    },
  ],
})

export type Metric = Schema.Schema.Type<typeof MetricSchema>

export const MetricNameSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name by which the metric is listed in the user interface.',
    }),
  ),
  'metric-id': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier by which this metric is referenced in the API.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ description: 'description', 'metric-id': 'metric-id' }] })

export type MetricName = Schema.Schema.Type<typeof MetricNameSchema>

export const MetricsListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(MetricNameSchema).annotate({
      description: 'The list of names and identifiers by which the metrics are referenced.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      data: [
        { description: 'description', 'metric-id': 'metric-id' },
        { description: 'description', 'metric-id': 'metric-id' },
      ],
    },
  ],
})

export type MetricsList = Schema.Schema.Type<typeof MetricsListSchema>

export const QueryjobStatsSchema = Schema.Struct({
  failed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of projects for which the query failed.',
      jsonSchemaExamples: [1],
    }),
  ),
  pending: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of projects scheduled for execution but pending. For very large jobs, not all projects are scheduled at the same time. Therefore, this number might increase as more projects are scheduled. This means that `successful + failed + pending` might be smaller than the total number of project that will be analyzed.\n',
      jsonSchemaExamples: [1],
    }),
  ),
  'success-with-result': Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of projects for which the query returned results.',
      jsonSchemaExamples: [3],
    }),
  ),
  'success-without-result': Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of projects for which the query was successful but returned no results.',
      jsonSchemaExamples: [5],
    }),
  ),
  successful: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of projects for which the query completed succesfully. These are broken down further between the ones that have results (`success-with-result`) and the ones that do not (`success-without-result`): `successful = success-with-result + success-without-result`.\n',
      jsonSchemaExamples: [8],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { failed: 1, pending: 1, 'success-with-result': 3, 'success-without-result': 5, successful: 8 },
  ],
})

export type QueryjobStats = Schema.Schema.Type<typeof QueryjobStatsSchema>

export const QueryjobSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the QueryJob.',
      jsonSchemaExamples: ['b45e291e7033460949ec986153c5416d22157d3e'],
    }),
  ),
  'result-url': Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to view the result of the query job.',
      jsonSchemaExamples: [
        'https://lgtm.com/api/v1.0/query/b45e291e7033460949ec986153c5416d22157d3e',
      ],
    }),
  ),
  stats: Schema.optionalKey(QueryjobStatsSchema),
}).annotate({
  jsonSchemaExamples: [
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
})

export type Queryjob = Schema.Schema.Type<typeof QueryjobSchema>

export const UploadSessionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the upload session',
      jsonSchemaExamples: ['0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL for uploading file content.',
      jsonSchemaExamples: [
        'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
      ],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      id: '0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
      url: 'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
    },
  ],
})

export type UploadSession = Schema.Schema.Type<typeof UploadSessionSchema>

export const OperationSchema = Schema.Struct({
  id: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The identifier for the operation.',
        jsonSchemaExamples: [7654321],
      }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'done']).annotate({
      description: 'Status of the operation.',
      jsonSchemaExamples: ['pending'],
    }),
  ),
  'task-result': Schema.optionalKey(
    Schema.Union([AnalysisSchema, CodeReviewSchema, QueryjobSchema]),
  ),
  'task-result-url': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL for the result of the task. For some operations, included only on completion.',
      jsonSchemaExamples: [
        'https://lgtm.example.com/api/v1.0/codereviews/b45e291e7033460949ec986153c5416d22157d3e',
      ],
    }),
  ),
  'task-type': Schema.Literals(['analysis', 'codereview', 'queryjob']),
  uploads: Schema.optionalKey(Schema.Record(Schema.String, UploadSessionSchema)),
}).annotate({
  jsonSchemaExamples: [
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
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ProjectLanguageStatsSchema = (() => {
  const M0 = LanguageStatsSchema
  const M1 = Schema.Struct({
    grade: Schema.optionalKey(
      Schema.Literals(['A+', 'A', 'B', 'C', 'D', 'E']).annotate({
        description: 'The grade of the code for this language.',
        jsonSchemaExamples: ['A+'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectLanguageStats = Schema.Schema.Type<typeof ProjectLanguageStatsSchema>

export const ProjectDetailsSchema = (() => {
  const M0 = ProjectSchema
  const M1 = Schema.Struct({
    languages: Schema.optionalKey(
      Schema.Array(ProjectLanguageStatsSchema).annotate({
        description: 'Per-language information.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectDetails = Schema.Schema.Type<typeof ProjectDetailsSchema>

export const ProjectListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(ProjectSchema).annotate({ description: 'A single page of projects.' }),
  ),
  nextPageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL to retrieve the next page of projects. Omitted if there is no next page.',
      jsonSchemaExamples: [
        'https://lgtm.example.com/api/v1.0/projects?start=AVAIySnWtmGBpZjIb27kbrqB2uK2HIU0Zk9Sfh19ya8nxzA4GE5bv9LxVPSjQCwHKThqAADNvp17WuWBuBe8901G-ryeA2tLD6JZh8lue2IM0EuqsqB9Wk5BAM6T0lEnXA',
      ],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type ProjectList = Schema.Schema.Type<typeof ProjectListSchema>

export const QueryResultEntrySchema = Schema.Struct({
  file: Schema.optionalKey(Schema.String),
  line: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  value: Schema.optionalKey(Schema.String),
})

export type QueryResultEntry = Schema.Schema.Type<typeof QueryResultEntrySchema>

export const QueryjobProjectResultsSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Columns returned by the query.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(Schema.Array(QueryResultEntrySchema)).annotate({
      description: 'Results of the query divided by row.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL for retrieving the next part of the results (if applicable).',
    }),
  ),
  project: Schema.optionalKey(ProjectSchema),
}).annotate({
  jsonSchemaExamples: [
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
})

export type QueryjobProjectResults = Schema.Schema.Type<typeof QueryjobProjectResultsSchema>

export const QueryjobResultsOverviewEntrySchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message. Only applies if `status` is `error`.' }),
  ),
  external: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of results that refer to elements outside the source tree (e.g., libraries). Only applies if `status` is `success`.',
      jsonSchemaExamples: [10],
    }),
  ),
  internal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of results that refer to elements within the source tree. Only applies if `status` is `success`.',
      jsonSchemaExamples: [1],
    }),
  ),
  project: Schema.optionalKey(ProjectSchema),
  status: Schema.optionalKey(
    Schema.Literals(['success', 'error']).annotate({
      description: 'Describes whether the query was sucessfully executed against the project.',
      jsonSchemaExamples: ['success'],
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of results returned by the query. This is broken down further into `internal` and `external` results. Only applies if `status` is `success`.\n',
      jsonSchemaExamples: [11],
    }),
  ),
})

export type QueryjobResultsOverviewEntry = Schema.Schema.Type<
  typeof QueryjobResultsOverviewEntrySchema
>

export const QueryjobResultsOverviewSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(QueryjobResultsOverviewEntrySchema)),
  next: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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
})

export type QueryjobResultsOverview = Schema.Schema.Type<typeof QueryjobResultsOverviewSchema>

export const VersionSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version number of the API.',
      jsonSchemaExamples: ['1.0'],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ apiVersion: '1.0' }] })

export type Version = Schema.Schema.Type<typeof VersionSchema>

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

export const getHandler = defineHandler({ response: Schema.toStandardSchemaV1(VersionSchema) })

export const getAnalysesAnalysisIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'analysis-id': Schema.String.check(
        Schema.isPattern(/[a-f0-9]+/),
        Schema.makeFilter((input) => [...input].length === 40, {
          expected: 'a string of 40 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnalysisSchema),
})

export const getAnalysesAnalysisIdAlertsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'analysis-id': Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Union([Schema.Struct({}).annotate({ jsonSchemaDeprecated: true }), Schema.Struct({})]),
  ),
})

export const postAnalysesProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'project-id': Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      commit: Schema.String,
      language: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(10))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getAnalysesProjectIdCommitsCommitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'project-id': Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      'commit-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(AnalysisSchema),
})

export const postCodereviewsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'project-id': Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      base: Schema.String,
      'external-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      'review-url': Schema.optionalKey(Schema.String),
      'callback-url': Schema.optionalKey(Schema.String),
      'callback-secret': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getCodereviewsReviewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'review-id': Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(CodeReviewSchema)),
})

export const getIssuesProjectIdAlertKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'project-id': Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      'alert-key': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOpenapiHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOperationsOperationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'operation-id': Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      start: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectListSchema),
})

export const postProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      repository: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      language: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      mode: Schema.optionalKey(Schema.Literals(['full', 'sparse', 'upload'])),
      commit: Schema.optionalKey(Schema.String),
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'worker-label': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'project-id': Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectDetailsSchema),
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'project-id': Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectDetailsSchema),
})

export const getProjectsProjectIdSettingsAnalysisConfigurationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'project-id': Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ source: Schema.optionalKey(Schema.Literals(['repository', 'administrator'])) }),
  ),
})

export const putProjectsProjectIdSettingsAnalysisConfigurationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'project-id': Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getProjectsProviderOrgNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ provider: Schema.String, org: Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ProjectDetailsSchema),
})

export const postQueryjobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.String,
      'project-id': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
          ),
        ),
      ),
      'projects-list': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getQueryjobsQueryjobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'queryjob-id': Schema.String })),
  response: Schema.toStandardSchemaV1(QueryjobSchema),
})

export const getQueryjobsQueryjobIdResultsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'queryjob-id': Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(QueryjobResultsOverviewSchema),
})

export const getQueryjobsQueryjobIdResultsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'queryjob-id': Schema.String, 'project-id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      nofilter: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(QueryjobProjectResultsSchema),
})

export const putSnapshotsUploadsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'session-id': Schema.String })),
})

export const postSnapshotsUploadsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'session-id': Schema.String })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteSnapshotsUploadsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'session-id': Schema.String })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getSnapshotsProjectIdLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'project-id': Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      language: Schema.String,
    }),
  ),
})

export const postSnapshotsProjectIdLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'project-id': Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      language: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      commit: Schema.String,
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UploadSessionSchema),
})

export const getSystemHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthSchema),
})

export const getSystemMetricsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MetricsListSchema),
})

export const getSystemMetricsMetricIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'metric-id': Schema.String })),
  response: Schema.toStandardSchemaV1(MetricSchema),
})
