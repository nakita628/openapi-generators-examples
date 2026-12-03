import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LanguageStatsSchema = z
  .object({
    alerts: z
      .int32()
      .meta({ description: 'The number of alerts for this language.', examples: [628] })
      .exactOptional(),
    'analysis-date': z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the commit was analyzed.' })
      .exactOptional(),
    'commit-date': z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time of the commit.' })
      .exactOptional(),
    'commit-id': z
      .string()
      .meta({
        description:
          'The latest successfully analyzed commit for the language. All statistics refer to this commit.',
        examples: ['04d7a2300feec9bbcc48185e370e3b5d3ae4da9d'],
      })
      .exactOptional(),
    language: z
      .string()
      .meta({ description: 'The short name for the language.', examples: ['javascript'] })
      .exactOptional(),
    lines: z
      .int32()
      .meta({ description: 'The number of lines of code for this language.', examples: [133298] })
      .exactOptional(),
    status: z
      .enum(['success', 'failure', 'pending'])
      .meta({ description: 'The status of the analysis of this language.', examples: ['success'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type LanguageStats = z.infer<typeof LanguageStatsSchema>

export const ProjectSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The numeric identifier of the project.', examples: [1234567] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The display name of the project.', examples: ['Apache Commons IO'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The full URL of the project on LGTM.',
        examples: ['https://lgtm.example.com/projects/g/apache/commons-io'],
      })
      .exactOptional(),
    'url-identifier': z
      .string()
      .meta({
        description: 'The URL identifier of the project.',
        examples: ['g/apache/commons-io'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        id: 1234567,
        name: 'Apache Commons IO',
        url: 'https://lgtm.example.com/projects/g/apache/commons-io',
        'url-identifier': 'g/apache/commons-io',
      },
    ],
  })

export type Project = z.infer<typeof ProjectSchema>

export const AnalysisSchema = z
  .object({
    'commit-id': z
      .string()
      .meta({
        description:
          'The commit identifier.\nThe commit identifier is included only if the same commit was successfully analyzed for all languages. A detailed breakdown of which commit was analyzed for each language is provided in the `languages` property.\n',
        examples: ['04d7a2300feec9bbcc48185e370e3b5d3ae4da9d'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The analysis identifier.',
        examples: ['2e65208b2f1872634132566a1a0ce6392407297c'],
      })
      .exactOptional(),
    languages: z
      .array(LanguageStatsSchema)
      .meta({ description: 'Per-language information.' })
      .exactOptional(),
    'log-url': z
      .string()
      .meta({
        description: 'A page on LGTM to view the logs for this analysis.',
        examples: [
          'https://lgtm.example.com/projects/g/yarnpkg/yarn/logs/analysis/2e65208b2f1872634132566a1a0ce6392407297c',
        ],
      })
      .exactOptional(),
    project: ProjectSchema.exactOptional(),
    'results-url': z
      .string()
      .meta({
        description: 'A page on LGTM to view the results of this analysis.',
        examples: [
          'https://lgtm.example.com/projects/g/yarnpkg/yarn/analysis/2e65208b2f1872634132566a1a0ce6392407297c/files',
        ],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Analysis = z.infer<typeof AnalysisSchema>

export const QueryPropertiesSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The `@id` of the query.', examples: ['js/incomplete-sanitization'] })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'The `@name` of the query.',
      examples: ['Incomplete string escaping or encoding'],
    })
    .exactOptional(),
  severity: z
    .string()
    .meta({ description: 'The severity of the query.', examples: ['warning'] })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({
      description: 'The `@tags` associated with the query.',
      examples: [['correctness', 'security', 'external/cwe/cwe-116']],
    })
    .exactOptional(),
})

export type QueryProperties = z.infer<typeof QueryPropertiesSchema>

export const QuerySchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The numeric identifier of the query.', examples: [10000] })
    .exactOptional(),
  language: z
    .string()
    .meta({
      description:
        'The [language code](https://lgtm.com/help/lgtm/analysis-faqs#which-languages-are-supported) of the query.',
      examples: ['javascript'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'The `@name` of the query.',
      examples: ['Incomplete string escaping or encoding'],
      deprecated: true,
    })
    .exactOptional(),
  pack: z
    .string()
    .meta({
      description: 'The name of the query pack that contains the query.',
      examples: ['com.lgtm/javascript-queries'],
    })
    .exactOptional(),
  properties: QueryPropertiesSchema.exactOptional(),
  url: z
    .string()
    .meta({
      description: 'A page on LGTM to view the details of the query.',
      examples: ['https://lgtm.example.com/rules/1000774/'],
    })
    .exactOptional(),
})

export type Query = z.infer<typeof QuerySchema>

export const CodereviewAlertsSchema = z.object({
  fixed: z
    .int32()
    .meta({ description: 'The number of alerts fixed by the patch for this query.', examples: [1] })
    .exactOptional(),
  new: z
    .int32()
    .meta({
      description: 'The number of alerts introduced by the patch for this query.',
      examples: [0],
    })
    .exactOptional(),
  query: QuerySchema.exactOptional(),
})

export type CodereviewAlerts = z.infer<typeof CodereviewAlertsSchema>

export const CodereviewLanguagesSchema = z.object({
  alerts: z
    .array(CodereviewAlertsSchema)
    .meta({ description: 'The list of added and fixed alerts per query for this language.' })
    .exactOptional(),
  fixed: z
    .int32()
    .meta({
      description: 'The total number of alerts fixed by the patch for this language.',
      examples: [1],
    })
    .exactOptional(),
  language: z
    .string()
    .meta({ description: 'The language analyzed.', examples: ['javascript'] })
    .exactOptional(),
  new: z
    .int32()
    .meta({
      description: 'The total number of alerts introduced by the patch for this language.',
      examples: [0],
    })
    .exactOptional(),
  status: z
    .enum(['pending', 'failure', 'success'])
    .meta({ description: 'The status for analysis of this language.', examples: ['success'] })
    .exactOptional(),
  'status-message': z
    .string()
    .meta({
      description:
        'The current state of analysis of this langauge. When available, a summary of analysis results.',
      examples: ['1 fixed alert'],
    })
    .exactOptional(),
})

export type CodereviewLanguages = z.infer<typeof CodereviewLanguagesSchema>

export const CodeReviewSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The identifier for the review.',
        examples: ['b45e291e7033460949ec986153c5416d22157d3e'],
      })
      .exactOptional(),
    languages: z
      .array(CodereviewLanguagesSchema)
      .meta({ description: 'Detailed information for each language analyzed.' })
      .exactOptional(),
    'results-url': z
      .string()
      .meta({
        description: 'A page on LGTM to view the status and results of this code review.',
        examples: [
          'https://lgtm.example.com/projects/g/yarnpkg/yarn/rev/pr-b45e291e7033460949ec986153c5416d22157d3e',
        ],
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'failure', 'success'])
      .meta({ description: 'The status of the code review.', examples: ['success'] })
      .exactOptional(),
    'status-message': z
      .string()
      .meta({
        description: 'A summary of the current status of the code review.',
        examples: ['Analysis succeeded'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type CodeReview = z.infer<typeof CodeReviewSchema>

type HealthType = {
  description?: string
  details?: { [key: string]: HealthType }
  status?: 'UNKNOWN' | 'UP' | 'DOWN'
}

export const HealthSchema: z.ZodType<HealthType> = z
  .object({
    description: z
      .string()
      .meta({ description: 'A description of the status of the service.' })
      .exactOptional(),
    details: z
      .record(
        z.string(),
        z.lazy(() => HealthSchema),
      )
      .meta({
        description:
          'Details of the health of the service. This contains information about the status of the components on which the service depends.',
      })
      .exactOptional(),
    status: z
      .enum(['UNKNOWN', 'UP', 'DOWN'])
      .meta({ description: 'The status of the service.', examples: ['UP'] })
      .exactOptional(),
  })
  .meta({ examples: [{ description: 'description', details: {}, status: 'UP' }] })

export type Health = z.infer<typeof HealthSchema>

export const MeasurementSchema = z
  .object({
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when this metric was computed.' })
      .exactOptional(),
    value: z
      .number()
      .meta({ description: 'The value of this metric at the timestamp reported.' })
      .exactOptional(),
  })
  .meta({ examples: [{ timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 }] })

export type Measurement = z.infer<typeof MeasurementSchema>

export const MetricSchema = z
  .object({
    measurements: z
      .array(MeasurementSchema)
      .meta({ description: 'A time series of values taken by the metric at different timestamps.' })
      .exactOptional(),
    'metric-id': z
      .string()
      .meta({ description: 'The identifier by which this metric is referenced in the API.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        measurements: [
          { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
          { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
        ],
        'metric-id': 'metric-id',
      },
    ],
  })

export type Metric = z.infer<typeof MetricSchema>

export const MetricNameSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The name by which the metric is listed in the user interface.' })
      .exactOptional(),
    'metric-id': z
      .string()
      .meta({ description: 'The identifier by which this metric is referenced in the API.' })
      .exactOptional(),
  })
  .meta({ examples: [{ description: 'description', 'metric-id': 'metric-id' }] })

export type MetricName = z.infer<typeof MetricNameSchema>

export const MetricsListSchema = z
  .object({
    data: z
      .array(MetricNameSchema)
      .meta({
        description: 'The list of names and identifiers by which the metrics are referenced.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        data: [
          { description: 'description', 'metric-id': 'metric-id' },
          { description: 'description', 'metric-id': 'metric-id' },
        ],
      },
    ],
  })

export type MetricsList = z.infer<typeof MetricsListSchema>

export const QueryjobStatsSchema = z
  .object({
    failed: z
      .int32()
      .meta({ description: 'The number of projects for which the query failed.', examples: [1] })
      .exactOptional(),
    pending: z
      .int32()
      .meta({
        description:
          'The number of projects scheduled for execution but pending. For very large jobs, not all projects are scheduled at the same time. Therefore, this number might increase as more projects are scheduled. This means that `successful + failed + pending` might be smaller than the total number of project that will be analyzed.\n',
        examples: [1],
      })
      .exactOptional(),
    'success-with-result': z
      .int32()
      .meta({
        description: 'The number of projects for which the query returned results.',
        examples: [3],
      })
      .exactOptional(),
    'success-without-result': z
      .int32()
      .meta({
        description:
          'The number of projects for which the query was successful but returned no results.',
        examples: [5],
      })
      .exactOptional(),
    successful: z
      .int32()
      .meta({
        description:
          'The number of projects for which the query completed succesfully. These are broken down further between the ones that have results (`success-with-result`) and the ones that do not (`success-without-result`): `successful = success-with-result + success-without-result`.\n',
        examples: [8],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        failed: 1,
        pending: 1,
        'success-with-result': 3,
        'success-without-result': 5,
        successful: 8,
      },
    ],
  })

export type QueryjobStats = z.infer<typeof QueryjobStatsSchema>

export const QueryjobSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The identifier for the QueryJob.',
        examples: ['b45e291e7033460949ec986153c5416d22157d3e'],
      })
      .exactOptional(),
    'result-url': z
      .string()
      .meta({
        description: 'URL to view the result of the query job.',
        examples: ['https://lgtm.com/api/v1.0/query/b45e291e7033460949ec986153c5416d22157d3e'],
      })
      .exactOptional(),
    stats: QueryjobStatsSchema.exactOptional(),
  })
  .meta({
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
  })

export type Queryjob = z.infer<typeof QueryjobSchema>

export const UploadSessionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The identifier of the upload session',
        examples: ['0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d'],
      })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'The URL for uploading file content.',
        examples: [
          'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
        ],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        id: '0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
        url: 'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
      },
    ],
  })

export type UploadSession = z.infer<typeof UploadSessionSchema>

export const OperationSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The identifier for the operation.', examples: [7654321] })
      .exactOptional(),
    status: z
      .enum(['pending', 'done'])
      .meta({ description: 'Status of the operation.', examples: ['pending'] })
      .exactOptional(),
    'task-result': z.xor([AnalysisSchema, CodeReviewSchema, QueryjobSchema]).exactOptional(),
    'task-result-url': z
      .string()
      .meta({
        description:
          'The URL for the result of the task. For some operations, included only on completion.',
        examples: [
          'https://lgtm.example.com/api/v1.0/codereviews/b45e291e7033460949ec986153c5416d22157d3e',
        ],
      })
      .exactOptional(),
    'task-type': z.enum(['analysis', 'codereview', 'queryjob']),
    uploads: z.record(z.string(), UploadSessionSchema).exactOptional(),
  })
  .meta({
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
  })

export type Operation = z.infer<typeof OperationSchema>

export const ProjectLanguageStatsSchema = z.intersection(
  LanguageStatsSchema,
  z.object({
    grade: z
      .enum(['A+', 'A', 'B', 'C', 'D', 'E'])
      .meta({ description: 'The grade of the code for this language.', examples: ['A+'] })
      .exactOptional(),
  }),
)

export type ProjectLanguageStats = z.infer<typeof ProjectLanguageStatsSchema>

export const ProjectDetailsSchema = z.intersection(
  ProjectSchema,
  z.object({
    languages: z
      .array(ProjectLanguageStatsSchema)
      .meta({ description: 'Per-language information.' })
      .exactOptional(),
  }),
)

export type ProjectDetails = z.infer<typeof ProjectDetailsSchema>

export const ProjectListSchema = z
  .object({
    data: z
      .array(ProjectSchema)
      .meta({ description: 'A single page of projects.' })
      .exactOptional(),
    nextPageUrl: z
      .string()
      .meta({
        description:
          'The URL to retrieve the next page of projects. Omitted if there is no next page.',
        examples: [
          'https://lgtm.example.com/api/v1.0/projects?start=AVAIySnWtmGBpZjIb27kbrqB2uK2HIU0Zk9Sfh19ya8nxzA4GE5bv9LxVPSjQCwHKThqAADNvp17WuWBuBe8901G-ryeA2tLD6JZh8lue2IM0EuqsqB9Wk5BAM6T0lEnXA',
        ],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type ProjectList = z.infer<typeof ProjectListSchema>

export const QueryResultEntrySchema = z.object({
  file: z.string().exactOptional(),
  line: z.int32().exactOptional(),
  url: z.url().exactOptional(),
  value: z.string().exactOptional(),
})

export type QueryResultEntry = z.infer<typeof QueryResultEntrySchema>

export const QueryjobProjectResultsSchema = z
  .object({
    columns: z
      .array(z.string())
      .meta({ description: 'Columns returned by the query.' })
      .exactOptional(),
    data: z
      .array(z.array(QueryResultEntrySchema))
      .meta({ description: 'Results of the query divided by row.' })
      .exactOptional(),
    next: z
      .string()
      .meta({ description: 'URL for retrieving the next part of the results (if applicable).' })
      .exactOptional(),
    project: ProjectSchema.exactOptional(),
  })
  .meta({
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
  })

export type QueryjobProjectResults = z.infer<typeof QueryjobProjectResultsSchema>

export const QueryjobResultsOverviewEntrySchema = z.object({
  error: z
    .string()
    .meta({ description: 'Error message. Only applies if `status` is `error`.' })
    .exactOptional(),
  external: z
    .int32()
    .meta({
      description:
        'Number of results that refer to elements outside the source tree (e.g., libraries). Only applies if `status` is `success`.',
      examples: [10],
    })
    .exactOptional(),
  internal: z
    .int32()
    .meta({
      description:
        'Number of results that refer to elements within the source tree. Only applies if `status` is `success`.',
      examples: [1],
    })
    .exactOptional(),
  project: ProjectSchema.exactOptional(),
  status: z
    .enum(['success', 'error'])
    .meta({
      description: 'Describes whether the query was sucessfully executed against the project.',
      examples: ['success'],
    })
    .exactOptional(),
  total: z
    .int32()
    .meta({
      description:
        'Number of results returned by the query. This is broken down further into `internal` and `external` results. Only applies if `status` is `success`.\n',
      examples: [11],
    })
    .exactOptional(),
})

export type QueryjobResultsOverviewEntry = z.infer<typeof QueryjobResultsOverviewEntrySchema>

export const QueryjobResultsOverviewSchema = z
  .object({
    data: z.array(QueryjobResultsOverviewEntrySchema).exactOptional(),
    next: z.string().exactOptional(),
  })
  .meta({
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
  })

export type QueryjobResultsOverview = z.infer<typeof QueryjobResultsOverviewSchema>

export const VersionSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({ description: 'The version number of the API.', examples: ['1.0'] })
      .exactOptional(),
  })
  .meta({ examples: [{ apiVersion: '1.0' }] })

export type Version = z.infer<typeof VersionSchema>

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
  param: z.object({
    'analysis-id': z
      .string()
      .regex(/[a-f0-9]+/)
      .length(40),
  }),
  response: AnalysisSchema,
})

export const getAnalysesAnalysisIdAlertsHandler = defineHandler({
  param: z.object({ 'analysis-id': z.string() }),
  query: z.object({
    'sarif-version': z.string().exactOptional(),
    'excluded-files': z.stringbool().default(false).exactOptional(),
  }),
  response: z.union([z.object({}).meta({ deprecated: true }), z.object({})]),
})

export const postAnalysesProjectIdHandler = defineHandler({
  param: z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    commit: z.string(),
    language: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(10),
      )
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const getAnalysesProjectIdCommitsCommitIdHandler = defineHandler({
  param: z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()), 'commit-id': z.string() }),
  response: AnalysisSchema,
})

export const postCodereviewsProjectIdHandler = defineHandler({
  param: z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    base: z.string(),
    'external-id': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    'review-url': z.string().exactOptional(),
    'callback-url': z.string().exactOptional(),
    'callback-secret': z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const getCodereviewsReviewIdHandler = defineHandler({
  param: z.object({ 'review-id': z.string() }),
  response: z.array(CodeReviewSchema),
})

export const getIssuesProjectIdAlertKeyHandler = defineHandler({
  param: z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()), 'alert-key': z.string() }),
  response: z.object({}),
})

export const getOpenapiHandler = defineHandler({ response: z.object({}) })

export const getOperationsOperationIdHandler = defineHandler({
  param: z.object({ 'operation-id': z.coerce.bigint().pipe(z.int64()) }),
  response: OperationSchema,
})

export const getProjectsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    start: z.string().exactOptional(),
  }),
  response: ProjectListSchema,
})

export const postProjectsHandler = defineHandler({
  query: z.object({
    repository: z.url(),
    language: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    mode: z.enum(['full', 'sparse', 'upload']).exactOptional(),
    commit: z.string().exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    'worker-label': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const getProjectsProjectIdHandler = defineHandler({
  param: z.object({ 'project-id': z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: ProjectDetailsSchema,
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: z.object({ 'project-id': z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: ProjectDetailsSchema,
})

export const getProjectsProjectIdSettingsAnalysisConfigurationHandler = defineHandler({
  param: z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ source: z.enum(['repository', 'administrator']).exactOptional() }),
})

export const putProjectsProjectIdSettingsAnalysisConfigurationHandler = defineHandler({
  param: z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()) }),
})

export const getProjectsProviderOrgNameHandler = defineHandler({
  param: z.object({ provider: z.string(), org: z.string(), name: z.string() }),
  response: ProjectDetailsSchema,
})

export const postQueryjobsHandler = defineHandler({
  query: z.object({
    language: z.string(),
    'project-id': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.coerce.bigint().pipe(z.int64())).min(0).max(200),
      )
      .exactOptional(),
    'projects-list': z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const getQueryjobsQueryjobIdHandler = defineHandler({
  param: z.object({ 'queryjob-id': z.string() }),
  response: QueryjobSchema,
})

export const getQueryjobsQueryjobIdResultsHandler = defineHandler({
  param: z.object({ 'queryjob-id': z.string() }),
  query: z.object({
    start: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: QueryjobResultsOverviewSchema,
})

export const getQueryjobsQueryjobIdResultsProjectIdHandler = defineHandler({
  param: z.object({ 'queryjob-id': z.string(), 'project-id': z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    nofilter: z.stringbool().default(false).exactOptional(),
  }),
  response: QueryjobProjectResultsSchema,
})

export const putSnapshotsUploadsSessionIdHandler = defineHandler({
  param: z.object({ 'session-id': z.string() }),
})

export const postSnapshotsUploadsSessionIdHandler = defineHandler({
  param: z.object({ 'session-id': z.string() }),
  response: OperationSchema,
})

export const deleteSnapshotsUploadsSessionIdHandler = defineHandler({
  param: z.object({ 'session-id': z.string() }),
  response: OperationSchema,
})

export const getSnapshotsProjectIdLanguageHandler = defineHandler({
  param: z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()), language: z.string() }),
})

export const postSnapshotsProjectIdLanguageHandler = defineHandler({
  param: z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()), language: z.string() }),
  query: z.object({ commit: z.string(), date: z.iso.datetime({ offset: true }).exactOptional() }),
  response: UploadSessionSchema,
})

export const getSystemHealthHandler = defineHandler({ response: HealthSchema })

export const getSystemMetricsHandler = defineHandler({ response: MetricsListSchema })

export const getSystemMetricsMetricIdHandler = defineHandler({
  param: z.object({ 'metric-id': z.string() }),
  response: MetricSchema,
})
