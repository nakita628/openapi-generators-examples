import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ErrorSchema = Schema.Struct({ Message: Schema.optionalKey(Schema.String) })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const SubIndustrySchema = Schema.Struct({
  Caption: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the SubIndustries.' }),
  ),
  ID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Sub Industry ID.' }),
  ),
})

export type SubIndustry = Schema.Schema.Type<typeof SubIndustrySchema>

export const IndustrySchema = Schema.Struct({
  Caption: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Industries.' }),
  ),
  ID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Industry ID.' }),
  ),
  SubIndustries: Schema.optionalKey(Schema.Array(SubIndustrySchema)),
})

export type Industry = Schema.Schema.Type<typeof IndustrySchema>

export const JobTypeIDSchema = Schema.Literals([
  'Undefined0',
  'Full-Time',
  'Part-Time',
  'Contract',
  'Undefined4',
  'Undefined5',
  'Student',
  'Undefined7',
  'Undefined8',
  'Casual',
  'Seasonal',
  'Temporary',
  'Permanent',
  'Co-op',
  'Apprenticeship',
]).annotate({ description: 'The type of work.' })

export type JobTypeID = Schema.Schema.Type<typeof JobTypeIDSchema>

export const JobTypeSchema = Schema.Struct({
  Caption: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the Job Type.' })),
  ID: Schema.optionalKey(JobTypeIDSchema),
})

export type JobType = Schema.Schema.Type<typeof JobTypeSchema>

export const RegionIDSchema = Schema.Literals([
  'Undefined',
  'Vancouver Island/Coast',
  'Mainland/Southwest',
  'Thompson-Okanagan',
  'Kootenay',
  'Cariboo',
  'North Coast',
  'Nechako',
  'Northeast',
]).annotate({ description: 'A region within B.C.' })

export type RegionID = Schema.Schema.Type<typeof RegionIDSchema>

export const RegionSchema = Schema.Struct({
  Caption: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the Region.' })),
  ID: Schema.optionalKey(RegionIDSchema),
})

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const LocationSchema = Schema.Struct({
  City: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the city where the job is located.' }),
  ),
  Province: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the province where the job is located.' }),
  ),
  RegionID: Schema.optionalKey(RegionSchema),
  RegionName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the region in B.C. where the job is located.',
    }),
  ),
}).annotate({
  description:
    'Details of where a job is located. A job can have up to three associated locations.',
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const MajorProjectSchema = Schema.Struct({
  Caption: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Major Project.' }),
  ),
  ID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The unique ID of the Major Project in the WorkBC Job Board database. Use this when restricting the Job Feed to only one Major Project.',
    }),
  ),
})

export type MajorProject = Schema.Schema.Type<typeof MajorProjectSchema>

export const RecordTypeSchema = Schema.Literals(['Undefined', 'Update', 'Delete']).annotate({
  description: 'The type of change that has happened to this job.',
})

export type RecordType = Schema.Schema.Type<typeof RecordTypeSchema>

export const JobSchema = Schema.Struct({
  EmployerName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the employer who is offering the job.' }),
  ),
  ExpiryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The date that the job will expire. It is the caller's responsibility to remove job postings once they expire. After this date the supplied Url will show a 404 page.",
    }),
  ),
  JobDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Details of the job posting. This is limited to 250 characters, and HTML tags are stripped out. For a full description, use the Url property to view the job posting on the WorkBC website.',
    }),
  ),
  JobID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique id of the job in the WorkBC Job Board database.',
    }),
  ),
  JobTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the job posting.' }),
  ),
  JobTypes: Schema.optionalKey(
    Schema.Array(JobTypeSchema).annotate({
      description: 'The types of work associated with this job.',
    }),
  ),
  Locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'Details of all of the locations where the job is available.',
    }),
  ),
  MajorProject: Schema.optionalKey(MajorProjectSchema),
  PostedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date that the job was posted.' }),
  ),
  RecordType: Schema.optionalKey(RecordTypeSchema),
  SalaryMax: Schema.optionalKey(Schema.Number),
  SalaryMin: Schema.optionalKey(Schema.Number),
  SalaryMultiplier: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The amount to multiply SalaryMin and SalaryMax by in order to convert to annual values. This is needed if you want to compare salaries for jobs that have been posted using different salary types.',
    }),
  ),
  SalaryType: Schema.optionalKey(Schema.String),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL for the live job posting on the WorkBC website.',
    }),
  ),
})

export type Job = Schema.Schema.Type<typeof JobSchema>

export const JobFeedResponseSchema = Schema.Struct({
  Jobs: Schema.optionalKey(Schema.Array(JobSchema)),
})

export type JobFeedResponse = Schema.Schema.Type<typeof JobFeedResponseSchema>

export const getIndustriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(IndustrySchema)),
})

export const getJobTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(JobTypeSchema)),
})

export const postJobsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      city: Schema.Literals(['Victoria', 'Vancouver'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('Victoria')))
        .annotate({
          description:
            'The name of a city within B.C. Only job postings located within the specified city will be included in the response. If not specified, the data is not filtered by city.',
        }),
      jobTypes: Schema.optionalKey(
        Schema.Literals([[1], [2]]).annotate({
          description:
            'ID values for types of job to filter on. Only job postings matching all specified values will be included in the response. If not specified, the data is not filtered by job type.',
        }),
      ),
      lastRequestDate: Schema.optionalKey(
        Schema.Literal('2018-08-29T00:00:00.000Z').annotate({
          description:
            'The date of the last request. Only job postings changed or deleted after this time will be included in the response. Default is _today_ - 10 days.',
        }),
      ),
      majorProjects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
        {
          description:
            'When true, only include job postings that have a Major Project associated with them. When false, only include job postings that do not have a Major Project associated with them. If not specified, the data is not filtered by major project, unless the MajorProjectID parameter is used.',
        },
      ),
      region: Schema.Literals([1, 2])
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({
          description:
            'The unique id of a region within B.C. Only job postings located within the specified region will be included in the response. If not specified, the data is not filtered by region',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobFeedResponseSchema),
})

export const getMajorProjectsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(MajorProjectSchema)),
})

export const getRegionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RegionSchema)),
})
