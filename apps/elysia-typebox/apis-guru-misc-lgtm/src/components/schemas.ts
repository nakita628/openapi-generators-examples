import { t } from 'elysia'

export const LanguageStatsSchema = t.Object(
  {
    alerts: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 628,
        description: 'The number of alerts for this language.',
      }),
    ),
    'analysis-date': t.Optional(t.Date({ description: 'The time the commit was analyzed.' })),
    'commit-date': t.Optional(t.Date({ description: 'The time of the commit.' })),
    'commit-id': t.Optional(
      t.String({
        example: '04d7a2300feec9bbcc48185e370e3b5d3ae4da9d',
        description:
          'The latest successfully analyzed commit for the language. All statistics refer to this commit.',
      }),
    ),
    language: t.Optional(
      t.String({ example: 'javascript', description: 'The short name for the language.' }),
    ),
    lines: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 133298,
        description: 'The number of lines of code for this language.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['success', 'failure', 'pending'], {
        example: 'success',
        description: 'The status of the analysis of this language.',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      alerts: 628,
      'analysis-date': '2000-01-23T04:56:07.000+00:00',
      'commit-date': '2000-01-23T04:56:07.000+00:00',
      'commit-id': '04d7a2300feec9bbcc48185e370e3b5d3ae4da9d',
      language: 'javascript',
      lines: 133298,
      status: 'success',
    },
  },
)

export const ProjectSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1234567,
        description: 'The numeric identifier of the project.',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Apache Commons IO', description: 'The display name of the project.' }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://lgtm.example.com/projects/g/apache/commons-io',
        description: 'The full URL of the project on LGTM.',
      }),
    ),
    'url-identifier': t.Optional(
      t.String({
        example: 'g/apache/commons-io',
        description: 'The URL identifier of the project.',
      }),
    ),
  },
  {
    example: {
      id: 1234567,
      name: 'Apache Commons IO',
      url: 'https://lgtm.example.com/projects/g/apache/commons-io',
      'url-identifier': 'g/apache/commons-io',
    },
  },
)

export const AnalysisSchema = t.Object(
  {
    'commit-id': t.Optional(
      t.String({
        example: '04d7a2300feec9bbcc48185e370e3b5d3ae4da9d',
        description:
          'The commit identifier.\nThe commit identifier is included only if the same commit was successfully analyzed for all languages. A detailed breakdown of which commit was analyzed for each language is provided in the `languages` property.\n',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '2e65208b2f1872634132566a1a0ce6392407297c',
        description: 'The analysis identifier.',
      }),
    ),
    languages: t.Optional(
      t.Array(LanguageStatsSchema, { description: 'Per-language information.' }),
    ),
    'log-url': t.Optional(
      t.String({
        example:
          'https://lgtm.example.com/projects/g/yarnpkg/yarn/logs/analysis/2e65208b2f1872634132566a1a0ce6392407297c',
        description: 'A page on LGTM to view the logs for this analysis.',
      }),
    ),
    project: t.Optional(ProjectSchema),
    'results-url': t.Optional(
      t.String({
        example:
          'https://lgtm.example.com/projects/g/yarnpkg/yarn/analysis/2e65208b2f1872634132566a1a0ce6392407297c/files',
        description: 'A page on LGTM to view the results of this analysis.',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const QueryPropertiesSchema = t.Object({
  id: t.Optional(
    t.String({ example: 'js/incomplete-sanitization', description: 'The `@id` of the query.' }),
  ),
  name: t.Optional(
    t.String({
      example: 'Incomplete string escaping or encoding',
      description: 'The `@name` of the query.',
    }),
  ),
  severity: t.Optional(t.String({ example: 'warning', description: 'The severity of the query.' })),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['correctness', 'security', 'external/cwe/cwe-116'],
      description: 'The `@tags` associated with the query.',
    }),
  ),
})

export const QuerySchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 10000,
      description: 'The numeric identifier of the query.',
    }),
  ),
  language: t.Optional(
    t.String({
      example: 'javascript',
      description:
        'The [language code](https://lgtm.com/help/lgtm/analysis-faqs#which-languages-are-supported) of the query.',
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'Incomplete string escaping or encoding',
      description: 'The `@name` of the query.',
      deprecated: true,
    }),
  ),
  pack: t.Optional(
    t.String({
      example: 'com.lgtm/javascript-queries',
      description: 'The name of the query pack that contains the query.',
    }),
  ),
  properties: t.Optional(QueryPropertiesSchema),
  url: t.Optional(
    t.String({
      example: 'https://lgtm.example.com/rules/1000774/',
      description: 'A page on LGTM to view the details of the query.',
    }),
  ),
})

export const CodereviewAlertsSchema = t.Object({
  fixed: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'The number of alerts fixed by the patch for this query.',
    }),
  ),
  new: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'The number of alerts introduced by the patch for this query.',
    }),
  ),
  query: t.Optional(QuerySchema),
})

export const CodereviewLanguagesSchema = t.Object({
  alerts: t.Optional(
    t.Array(CodereviewAlertsSchema, {
      description: 'The list of added and fixed alerts per query for this language.',
    }),
  ),
  fixed: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'The total number of alerts fixed by the patch for this language.',
    }),
  ),
  language: t.Optional(t.String({ example: 'javascript', description: 'The language analyzed.' })),
  new: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'The total number of alerts introduced by the patch for this language.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['pending', 'failure', 'success'], {
      example: 'success',
      description: 'The status for analysis of this language.',
      default: undefined,
    }),
  ),
  'status-message': t.Optional(
    t.String({
      example: '1 fixed alert',
      description:
        'The current state of analysis of this langauge. When available, a summary of analysis results.',
    }),
  ),
})

export const CodeReviewSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: 'b45e291e7033460949ec986153c5416d22157d3e',
        description: 'The identifier for the review.',
      }),
    ),
    languages: t.Optional(
      t.Array(CodereviewLanguagesSchema, {
        description: 'Detailed information for each language analyzed.',
      }),
    ),
    'results-url': t.Optional(
      t.String({
        example:
          'https://lgtm.example.com/projects/g/yarnpkg/yarn/rev/pr-b45e291e7033460949ec986153c5416d22157d3e',
        description: 'A page on LGTM to view the status and results of this code review.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'failure', 'success'], {
        example: 'success',
        description: 'The status of the code review.',
        default: undefined,
      }),
    ),
    'status-message': t.Optional(
      t.String({
        example: 'Analysis succeeded',
        description: 'A summary of the current status of the code review.',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const HealthSchema = t.Recursive((Self) =>
  t.Object(
    {
      description: t.Optional(
        t.String({ description: 'A description of the status of the service.' }),
      ),
      details: t.Optional(
        t.Record(t.String(), Self, {
          description:
            'Details of the health of the service. This contains information about the status of the components on which the service depends.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['UNKNOWN', 'UP', 'DOWN'], {
          example: 'UP',
          description: 'The status of the service.',
          default: undefined,
        }),
      ),
    },
    { example: { description: 'description', details: {}, status: 'UP' } },
  ),
)

export const MeasurementSchema = t.Object(
  {
    timestamp: t.Optional(
      t.Date({ description: 'The date and time when this metric was computed.' }),
    ),
    value: t.Optional(
      t.Number({ description: 'The value of this metric at the timestamp reported.' }),
    ),
  },
  { example: { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 } },
)

export const MetricSchema = t.Object(
  {
    measurements: t.Optional(
      t.Array(MeasurementSchema, {
        description: 'A time series of values taken by the metric at different timestamps.',
      }),
    ),
    'metric-id': t.Optional(
      t.String({ description: 'The identifier by which this metric is referenced in the API.' }),
    ),
  },
  {
    example: {
      measurements: [
        { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
        { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
      ],
      'metric-id': 'metric-id',
    },
  },
)

export const MetricNameSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'The name by which the metric is listed in the user interface.' }),
    ),
    'metric-id': t.Optional(
      t.String({ description: 'The identifier by which this metric is referenced in the API.' }),
    ),
  },
  { example: { description: 'description', 'metric-id': 'metric-id' } },
)

export const MetricsListSchema = t.Object(
  {
    data: t.Optional(
      t.Array(MetricNameSchema, {
        description: 'The list of names and identifiers by which the metrics are referenced.',
      }),
    ),
  },
  {
    example: {
      data: [
        { description: 'description', 'metric-id': 'metric-id' },
        { description: 'description', 'metric-id': 'metric-id' },
      ],
    },
  },
)

export const QueryjobStatsSchema = t.Object(
  {
    failed: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'The number of projects for which the query failed.',
      }),
    ),
    pending: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'The number of projects scheduled for execution but pending. For very large jobs, not all projects are scheduled at the same time. Therefore, this number might increase as more projects are scheduled. This means that `successful + failed + pending` might be smaller than the total number of project that will be analyzed.\n',
      }),
    ),
    'success-with-result': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 3,
        description: 'The number of projects for which the query returned results.',
      }),
    ),
    'success-without-result': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 5,
        description:
          'The number of projects for which the query was successful but returned no results.',
      }),
    ),
    successful: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 8,
        description:
          'The number of projects for which the query completed succesfully. These are broken down further between the ones that have results (`success-with-result`) and the ones that do not (`success-without-result`): `successful = success-with-result + success-without-result`.\n',
      }),
    ),
  },
  {
    example: {
      failed: 1,
      pending: 1,
      'success-with-result': 3,
      'success-without-result': 5,
      successful: 8,
    },
  },
)

export const QueryjobSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: 'b45e291e7033460949ec986153c5416d22157d3e',
        description: 'The identifier for the QueryJob.',
      }),
    ),
    'result-url': t.Optional(
      t.String({
        example: 'https://lgtm.com/api/v1.0/query/b45e291e7033460949ec986153c5416d22157d3e',
        description: 'URL to view the result of the query job.',
      }),
    ),
    stats: t.Optional(QueryjobStatsSchema),
  },
  {
    example: {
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
  },
)

export const UploadSessionSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
        description: 'The identifier of the upload session',
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        example:
          'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
        description: 'The URL for uploading file content.',
      }),
    ),
  },
  {
    example: {
      id: '0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
      url: 'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
    },
  },
)

export const OperationSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 7654321,
        description: 'The identifier for the operation.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'done'], {
        example: 'pending',
        description: 'Status of the operation.',
        default: undefined,
      }),
    ),
    'task-result': t.Optional(t.Union([AnalysisSchema, CodeReviewSchema, QueryjobSchema])),
    'task-result-url': t.Optional(
      t.String({
        example:
          'https://lgtm.example.com/api/v1.0/codereviews/b45e291e7033460949ec986153c5416d22157d3e',
        description:
          'The URL for the result of the task. For some operations, included only on completion.',
      }),
    ),
    'task-type': t.UnionEnum(['analysis', 'codereview', 'queryjob'], { default: undefined }),
    uploads: t.Optional(t.Record(t.String(), UploadSessionSchema)),
  },
  {
    example: {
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
  },
)

export const ProjectLanguageStatsSchema = t.Intersect([
  LanguageStatsSchema,
  t.Object({
    grade: t.Optional(
      t.UnionEnum(['A+', 'A', 'B', 'C', 'D', 'E'], {
        example: 'A+',
        description: 'The grade of the code for this language.',
        default: undefined,
      }),
    ),
  }),
])

export const ProjectDetailsSchema = t.Intersect([
  ProjectSchema,
  t.Object({
    languages: t.Optional(
      t.Array(ProjectLanguageStatsSchema, { description: 'Per-language information.' }),
    ),
  }),
])

export const ProjectListSchema = t.Object(
  {
    data: t.Optional(t.Array(ProjectSchema, { description: 'A single page of projects.' })),
    nextPageUrl: t.Optional(
      t.String({
        example:
          'https://lgtm.example.com/api/v1.0/projects?start=AVAIySnWtmGBpZjIb27kbrqB2uK2HIU0Zk9Sfh19ya8nxzA4GE5bv9LxVPSjQCwHKThqAADNvp17WuWBuBe8901G-ryeA2tLD6JZh8lue2IM0EuqsqB9Wk5BAM6T0lEnXA',
        description:
          'The URL to retrieve the next page of projects. Omitted if there is no next page.',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const QueryResultEntrySchema = t.Object({
  file: t.Optional(t.String()),
  line: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  url: t.Optional(t.String({ format: 'uri' })),
  value: t.Optional(t.String()),
})

export const QueryjobProjectResultsSchema = t.Object(
  {
    columns: t.Optional(t.Array(t.String(), { description: 'Columns returned by the query.' })),
    data: t.Optional(
      t.Array(t.Array(QueryResultEntrySchema), {
        description: 'Results of the query divided by row.',
      }),
    ),
    next: t.Optional(
      t.String({ description: 'URL for retrieving the next part of the results (if applicable).' }),
    ),
    project: t.Optional(ProjectSchema),
  },
  {
    example: {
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
  },
)

export const QueryjobResultsOverviewEntrySchema = t.Object({
  error: t.Optional(
    t.String({ description: 'Error message. Only applies if `status` is `error`.' }),
  ),
  external: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 10,
      description:
        'Number of results that refer to elements outside the source tree (e.g., libraries). Only applies if `status` is `success`.',
    }),
  ),
  internal: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description:
        'Number of results that refer to elements within the source tree. Only applies if `status` is `success`.',
    }),
  ),
  project: t.Optional(ProjectSchema),
  status: t.Optional(
    t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Describes whether the query was sucessfully executed against the project.',
      default: undefined,
    }),
  ),
  total: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 11,
      description:
        'Number of results returned by the query. This is broken down further into `internal` and `external` results. Only applies if `status` is `success`.\n',
    }),
  ),
})

export const QueryjobResultsOverviewSchema = t.Object(
  { data: t.Optional(t.Array(QueryjobResultsOverviewEntrySchema)), next: t.Optional(t.String()) },
  {
    example: {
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
  },
)

export const VersionSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({ example: '1.0', description: 'The version number of the API.' }),
    ),
  },
  { example: { apiVersion: '1.0' } },
)
