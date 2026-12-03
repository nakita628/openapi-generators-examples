import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorSchema = z.object({ Message: z.string().exactOptional() })

export type Error = z.infer<typeof ErrorSchema>

export const SubIndustrySchema = z.object({
  Caption: z.string().meta({ description: 'The name of the SubIndustries.' }).exactOptional(),
  ID: z.int().meta({ description: 'Sub Industry ID.' }).exactOptional(),
})

export type SubIndustry = z.infer<typeof SubIndustrySchema>

export const IndustrySchema = z.object({
  Caption: z.string().meta({ description: 'The name of the Industries.' }).exactOptional(),
  ID: z.int().meta({ description: 'Industry ID.' }).exactOptional(),
  SubIndustries: z.array(SubIndustrySchema).exactOptional(),
})

export type Industry = z.infer<typeof IndustrySchema>

export const JobTypeIDSchema = z
  .union([
    z.literal('Undefined0'),
    z.literal('Full-Time'),
    z.literal('Part-Time'),
    z.literal('Contract'),
    z.literal('Undefined4'),
    z.literal('Undefined5'),
    z.literal('Student'),
    z.literal('Undefined7'),
    z.literal('Undefined8'),
    z.literal('Casual'),
    z.literal('Seasonal'),
    z.literal('Temporary'),
    z.literal('Permanent'),
    z.literal('Co-op'),
    z.literal('Apprenticeship'),
  ])
  .meta({ description: 'The type of work.' })

export type JobTypeID = z.infer<typeof JobTypeIDSchema>

export const JobTypeSchema = z.object({
  Caption: z.string().meta({ description: 'The name of the Job Type.' }).exactOptional(),
  ID: JobTypeIDSchema.exactOptional(),
})

export type JobType = z.infer<typeof JobTypeSchema>

export const RegionIDSchema = z
  .union([
    z.literal('Undefined'),
    z.literal('Vancouver Island/Coast'),
    z.literal('Mainland/Southwest'),
    z.literal('Thompson-Okanagan'),
    z.literal('Kootenay'),
    z.literal('Cariboo'),
    z.literal('North Coast'),
    z.literal('Nechako'),
    z.literal('Northeast'),
  ])
  .meta({ description: 'A region within B.C.' })

export type RegionID = z.infer<typeof RegionIDSchema>

export const RegionSchema = z.object({
  Caption: z.string().meta({ description: 'The name of the Region.' }).exactOptional(),
  ID: RegionIDSchema.exactOptional(),
})

export type Region = z.infer<typeof RegionSchema>

export const LocationSchema = z
  .object({
    City: z
      .string()
      .meta({ description: 'The name of the city where the job is located.' })
      .exactOptional(),
    Province: z
      .string()
      .meta({ description: 'The name of the province where the job is located.' })
      .exactOptional(),
    RegionID: RegionSchema.exactOptional(),
    RegionName: z
      .string()
      .meta({ description: 'The name of the region in B.C. where the job is located.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of where a job is located. A job can have up to three associated locations.',
  })

export type Location = z.infer<typeof LocationSchema>

export const MajorProjectSchema = z.object({
  Caption: z.string().meta({ description: 'The name of the Major Project.' }).exactOptional(),
  ID: z
    .int()
    .meta({
      description:
        'The unique ID of the Major Project in the WorkBC Job Board database. Use this when restricting the Job Feed to only one Major Project.',
    })
    .exactOptional(),
})

export type MajorProject = z.infer<typeof MajorProjectSchema>

export const RecordTypeSchema = z
  .union([z.literal('Undefined'), z.literal('Update'), z.literal('Delete')])
  .meta({ description: 'The type of change that has happened to this job.' })

export type RecordType = z.infer<typeof RecordTypeSchema>

export const JobSchema = z.object({
  EmployerName: z
    .string()
    .meta({ description: 'The name of the employer who is offering the job.' })
    .exactOptional(),
  ExpiryDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "The date that the job will expire. It is the caller's responsibility to remove job postings once they expire. After this date the supplied Url will show a 404 page.",
    })
    .exactOptional(),
  JobDescription: z
    .string()
    .meta({
      description:
        'Details of the job posting. This is limited to 250 characters, and HTML tags are stripped out. For a full description, use the Url property to view the job posting on the WorkBC website.',
    })
    .exactOptional(),
  JobID: z
    .int()
    .meta({ description: 'The unique id of the job in the WorkBC Job Board database.' })
    .exactOptional(),
  JobTitle: z.string().meta({ description: 'The name of the job posting.' }).exactOptional(),
  JobTypes: z
    .array(JobTypeSchema)
    .meta({ description: 'The types of work associated with this job.' })
    .exactOptional(),
  Locations: z
    .array(LocationSchema)
    .meta({ description: 'Details of all of the locations where the job is available.' })
    .exactOptional(),
  MajorProject: MajorProjectSchema.exactOptional(),
  PostedDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date that the job was posted.' })
    .exactOptional(),
  RecordType: RecordTypeSchema.exactOptional(),
  SalaryMax: z.number().exactOptional(),
  SalaryMin: z.number().exactOptional(),
  SalaryMultiplier: z
    .int()
    .meta({
      description:
        'The amount to multiply SalaryMin and SalaryMax by in order to convert to annual values. This is needed if you want to compare salaries for jobs that have been posted using different salary types.',
    })
    .exactOptional(),
  SalaryType: z.string().exactOptional(),
  Url: z
    .string()
    .meta({ description: 'The URL for the live job posting on the WorkBC website.' })
    .exactOptional(),
})

export type Job = z.infer<typeof JobSchema>

export const JobFeedResponseSchema = z.object({ Jobs: z.array(JobSchema).exactOptional() })

export type JobFeedResponse = z.infer<typeof JobFeedResponseSchema>

export const getIndustriesHandler = defineHandler({ response: z.array(IndustrySchema) })

export const getJobTypesHandler = defineHandler({ response: z.array(JobTypeSchema) })

export const postJobsHandler = defineHandler({
  json: z.object({
    city: z
      .enum(['Victoria', 'Vancouver'])
      .default('Victoria')
      .meta({
        description:
          'The name of a city within B.C. Only job postings located within the specified city will be included in the response. If not specified, the data is not filtered by city.',
      })
      .exactOptional(),
    jobTypes: z
      .union([z.tuple([z.literal(1)]), z.tuple([z.literal(2)])])
      .meta({
        description:
          'ID values for types of job to filter on. Only job postings matching all specified values will be included in the response. If not specified, the data is not filtered by job type.',
      })
      .exactOptional(),
    lastRequestDate: z
      .literal('2018-08-29T00:00:00.000Z')
      .meta({
        description:
          'The date of the last request. Only job postings changed or deleted after this time will be included in the response. Default is _today_ - 10 days.',
      })
      .exactOptional(),
    majorProjects: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When true, only include job postings that have a Major Project associated with them. When false, only include job postings that do not have a Major Project associated with them. If not specified, the data is not filtered by major project, unless the MajorProjectID parameter is used.',
      })
      .exactOptional(),
    region: z
      .union([z.literal(1), z.literal(2)])
      .default(1)
      .meta({
        description:
          'The unique id of a region within B.C. Only job postings located within the specified region will be included in the response. If not specified, the data is not filtered by region',
      })
      .exactOptional(),
  }),
  response: JobFeedResponseSchema,
})

export const getMajorProjectsHandler = defineHandler({ response: z.array(MajorProjectSchema) })

export const getRegionsHandler = defineHandler({ response: z.array(RegionSchema) })
