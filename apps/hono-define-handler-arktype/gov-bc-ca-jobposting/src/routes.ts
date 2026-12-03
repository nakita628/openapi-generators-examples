import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type({ 'Message?': 'string' })

export type Error = typeof ErrorSchema.infer

export const SubIndustrySchema = type({
  'Caption?': type('string').describe('The name of the SubIndustries.'),
  'ID?': type('number.integer').describe('Sub Industry ID.'),
})

export type SubIndustry = typeof SubIndustrySchema.infer

export const IndustrySchema = type({
  'Caption?': type('string').describe('The name of the Industries.'),
  'ID?': type('number.integer').describe('Industry ID.'),
  'SubIndustries?': type(SubIndustrySchema).array(),
})

export type Industry = typeof IndustrySchema.infer

export const JobTypeIDSchema = type(
  "'Undefined0' | 'Full-Time' | 'Part-Time' | 'Contract' | 'Undefined4' | 'Undefined5' | 'Student' | 'Undefined7' | 'Undefined8' | 'Casual' | 'Seasonal' | 'Temporary' | 'Permanent' | 'Co-op' | 'Apprenticeship'",
).describe('The type of work.')

export type JobTypeID = typeof JobTypeIDSchema.infer

export const JobTypeSchema = type({
  'Caption?': type('string').describe('The name of the Job Type.'),
  'ID?': JobTypeIDSchema,
})

export type JobType = typeof JobTypeSchema.infer

export const RegionIDSchema = type(
  "'Undefined' | 'Vancouver Island/Coast' | 'Mainland/Southwest' | 'Thompson-Okanagan' | 'Kootenay' | 'Cariboo' | 'North Coast' | 'Nechako' | 'Northeast'",
).describe('A region within B.C.')

export type RegionID = typeof RegionIDSchema.infer

export const RegionSchema = type({
  'Caption?': type('string').describe('The name of the Region.'),
  'ID?': RegionIDSchema,
})

export type Region = typeof RegionSchema.infer

export const LocationSchema = type({
  'City?': type('string').describe('The name of the city where the job is located.'),
  'Province?': type('string').describe('The name of the province where the job is located.'),
  'RegionID?': RegionSchema,
  'RegionName?': type('string').describe(
    'The name of the region in B.C. where the job is located.',
  ),
}).describe('Details of where a job is located. A job can have up to three associated locations.')

export type Location = typeof LocationSchema.infer

export const MajorProjectSchema = type({
  'Caption?': type('string').describe('The name of the Major Project.'),
  'ID?': type('number.integer').describe(
    'The unique ID of the Major Project in the WorkBC Job Board database. Use this when restricting the Job Feed to only one Major Project.',
  ),
})

export type MajorProject = typeof MajorProjectSchema.infer

export const RecordTypeSchema = type("'Undefined' | 'Update' | 'Delete'").describe(
  'The type of change that has happened to this job.',
)

export type RecordType = typeof RecordTypeSchema.infer

export const JobSchema = type({
  'EmployerName?': type('string').describe('The name of the employer who is offering the job.'),
  'ExpiryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The date that the job will expire. It is the caller's responsibility to remove job postings once they expire. After this date the supplied Url will show a 404 page.",
  ),
  'JobDescription?': type('string').describe(
    'Details of the job posting. This is limited to 250 characters, and HTML tags are stripped out. For a full description, use the Url property to view the job posting on the WorkBC website.',
  ),
  'JobID?': type('number.integer').describe(
    'The unique id of the job in the WorkBC Job Board database.',
  ),
  'JobTitle?': type('string').describe('The name of the job posting.'),
  'JobTypes?': type(JobTypeSchema).array().describe('The types of work associated with this job.'),
  'Locations?': type(LocationSchema)
    .array()
    .describe('Details of all of the locations where the job is available.'),
  'MajorProject?': MajorProjectSchema,
  'PostedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that the job was posted.'),
  'RecordType?': RecordTypeSchema,
  'SalaryMax?': 'number',
  'SalaryMin?': 'number',
  'SalaryMultiplier?': type('number.integer').describe(
    'The amount to multiply SalaryMin and SalaryMax by in order to convert to annual values. This is needed if you want to compare salaries for jobs that have been posted using different salary types.',
  ),
  'SalaryType?': 'string',
  'Url?': type('string').describe('The URL for the live job posting on the WorkBC website.'),
})

export type Job = typeof JobSchema.infer

export const JobFeedResponseSchema = type({ 'Jobs?': type(JobSchema).array() })

export type JobFeedResponse = typeof JobFeedResponseSchema.infer

export const getIndustriesHandler = defineHandler({
  response: { '~standard': type(IndustrySchema).array()['~standard'] },
})

export const getJobTypesHandler = defineHandler({
  response: { '~standard': type(JobTypeSchema).array()['~standard'] },
})

export const postJobsHandler = defineHandler({
  json: {
    '~standard': type({
      'city?': type("'Victoria' | 'Vancouver'").describe(
        'The name of a city within B.C. Only job postings located within the specified city will be included in the response. If not specified, the data is not filtered by city.',
      ),
      'jobTypes?': type('unknown').describe(
        'ID values for types of job to filter on. Only job postings matching all specified values will be included in the response. If not specified, the data is not filtered by job type.',
      ),
      'lastRequestDate?': type("'2018-08-29T00:00:00.000Z'").describe(
        'The date of the last request. Only job postings changed or deleted after this time will be included in the response. Default is _today_ - 10 days.',
      ),
      'majorProjects?': type('boolean').describe(
        'When true, only include job postings that have a Major Project associated with them. When false, only include job postings that do not have a Major Project associated with them. If not specified, the data is not filtered by major project, unless the MajorProjectID parameter is used.',
      ),
      'region?': type('1 | 2').describe(
        'The unique id of a region within B.C. Only job postings located within the specified region will be included in the response. If not specified, the data is not filtered by region',
      ),
    })['~standard'],
  },
  response: { '~standard': JobFeedResponseSchema['~standard'] },
})

export const getMajorProjectsHandler = defineHandler({
  response: { '~standard': type(MajorProjectSchema).array()['~standard'] },
})

export const getRegionsHandler = defineHandler({
  response: { '~standard': type(RegionSchema).array()['~standard'] },
})
