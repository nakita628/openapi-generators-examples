import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.partial(v.object({ Message: v.string() })),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const SubIndustrySchema = v.pipe(
  v.partial(
    v.object({
      Caption: v.pipe(v.string(), v.description('The name of the SubIndustries.')),
      ID: v.pipe(v.pipe(v.number(), v.integer()), v.description('Sub Industry ID.')),
    }),
  ),
  v.metadata({ ref: 'SubIndustry' }),
)

export type SubIndustry = v.InferOutput<typeof SubIndustrySchema>

export const IndustrySchema = v.pipe(
  v.partial(
    v.object({
      Caption: v.pipe(v.string(), v.description('The name of the Industries.')),
      ID: v.pipe(v.pipe(v.number(), v.integer()), v.description('Industry ID.')),
      SubIndustries: v.array(SubIndustrySchema),
    }),
  ),
  v.metadata({ ref: 'Industry' }),
)

export type Industry = v.InferOutput<typeof IndustrySchema>

export const JobTypeIDSchema = v.pipe(
  v.pipe(
    v.union([
      v.literal('Undefined0'),
      v.literal('Full-Time'),
      v.literal('Part-Time'),
      v.literal('Contract'),
      v.literal('Undefined4'),
      v.literal('Undefined5'),
      v.literal('Student'),
      v.literal('Undefined7'),
      v.literal('Undefined8'),
      v.literal('Casual'),
      v.literal('Seasonal'),
      v.literal('Temporary'),
      v.literal('Permanent'),
      v.literal('Co-op'),
      v.literal('Apprenticeship'),
    ]),
    v.description('The type of work.'),
  ),
  v.metadata({ ref: 'JobTypeID' }),
)

export type JobTypeID = v.InferOutput<typeof JobTypeIDSchema>

export const JobTypeSchema = v.pipe(
  v.partial(
    v.object({
      Caption: v.pipe(v.string(), v.description('The name of the Job Type.')),
      ID: JobTypeIDSchema,
    }),
  ),
  v.metadata({ ref: 'JobType' }),
)

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const RegionIDSchema = v.pipe(
  v.pipe(
    v.union([
      v.literal('Undefined'),
      v.literal('Vancouver Island/Coast'),
      v.literal('Mainland/Southwest'),
      v.literal('Thompson-Okanagan'),
      v.literal('Kootenay'),
      v.literal('Cariboo'),
      v.literal('North Coast'),
      v.literal('Nechako'),
      v.literal('Northeast'),
    ]),
    v.description('A region within B.C.'),
  ),
  v.metadata({ ref: 'RegionID' }),
)

export type RegionID = v.InferOutput<typeof RegionIDSchema>

export const RegionSchema = v.pipe(
  v.partial(
    v.object({
      Caption: v.pipe(v.string(), v.description('The name of the Region.')),
      ID: RegionIDSchema,
    }),
  ),
  v.metadata({ ref: 'Region' }),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const LocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        City: v.pipe(v.string(), v.description('The name of the city where the job is located.')),
        Province: v.pipe(
          v.string(),
          v.description('The name of the province where the job is located.'),
        ),
        RegionID: RegionSchema,
        RegionName: v.pipe(
          v.string(),
          v.description('The name of the region in B.C. where the job is located.'),
        ),
      }),
    ),
    v.description(
      'Details of where a job is located. A job can have up to three associated locations.',
    ),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const MajorProjectSchema = v.pipe(
  v.partial(
    v.object({
      Caption: v.pipe(v.string(), v.description('The name of the Major Project.')),
      ID: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The unique ID of the Major Project in the WorkBC Job Board database. Use this when restricting the Job Feed to only one Major Project.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MajorProject' }),
)

export type MajorProject = v.InferOutput<typeof MajorProjectSchema>

export const RecordTypeSchema = v.pipe(
  v.pipe(
    v.union([v.literal('Undefined'), v.literal('Update'), v.literal('Delete')]),
    v.description('The type of change that has happened to this job.'),
  ),
  v.metadata({ ref: 'RecordType' }),
)

export type RecordType = v.InferOutput<typeof RecordTypeSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.object({
      EmployerName: v.pipe(
        v.string(),
        v.description('The name of the employer who is offering the job.'),
      ),
      ExpiryDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The date that the job will expire. It is the caller's responsibility to remove job postings once they expire. After this date the supplied Url will show a 404 page.",
        ),
      ),
      JobDescription: v.pipe(
        v.string(),
        v.description(
          'Details of the job posting. This is limited to 250 characters, and HTML tags are stripped out. For a full description, use the Url property to view the job posting on the WorkBC website.',
        ),
      ),
      JobID: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The unique id of the job in the WorkBC Job Board database.'),
      ),
      JobTitle: v.pipe(v.string(), v.description('The name of the job posting.')),
      JobTypes: v.pipe(
        v.array(JobTypeSchema),
        v.description('The types of work associated with this job.'),
      ),
      Locations: v.pipe(
        v.array(LocationSchema),
        v.description('Details of all of the locations where the job is available.'),
      ),
      MajorProject: MajorProjectSchema,
      PostedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date that the job was posted.'),
      ),
      RecordType: RecordTypeSchema,
      SalaryMax: v.number(),
      SalaryMin: v.number(),
      SalaryMultiplier: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The amount to multiply SalaryMin and SalaryMax by in order to convert to annual values. This is needed if you want to compare salaries for jobs that have been posted using different salary types.',
        ),
      ),
      SalaryType: v.string(),
      Url: v.pipe(
        v.string(),
        v.description('The URL for the live job posting on the WorkBC website.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Job' }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const JobFeedResponseSchema = v.pipe(
  v.partial(v.object({ Jobs: v.array(JobSchema) })),
  v.metadata({ ref: 'JobFeedResponse' }),
)

export type JobFeedResponse = v.InferOutput<typeof JobFeedResponseSchema>
