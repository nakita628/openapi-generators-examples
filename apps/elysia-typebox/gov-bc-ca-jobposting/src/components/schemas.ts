import { t } from 'elysia'

export const ErrorSchema = t.Object({ Message: t.Optional(t.String()) })

export const SubIndustrySchema = t.Object({
  Caption: t.Optional(t.String({ description: 'The name of the SubIndustries.' })),
  ID: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Sub Industry ID.' })),
})

export const IndustrySchema = t.Object({
  Caption: t.Optional(t.String({ description: 'The name of the Industries.' })),
  ID: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Industry ID.' })),
  SubIndustries: t.Optional(t.Array(SubIndustrySchema)),
})

export const JobTypeIDSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The type of work.', default: undefined },
)

export const JobTypeSchema = t.Object({
  Caption: t.Optional(t.String({ description: 'The name of the Job Type.' })),
  ID: t.Optional(JobTypeIDSchema),
})

export const RegionIDSchema = t.UnionEnum(
  [
    'Undefined',
    'Vancouver Island/Coast',
    'Mainland/Southwest',
    'Thompson-Okanagan',
    'Kootenay',
    'Cariboo',
    'North Coast',
    'Nechako',
    'Northeast',
  ],
  { description: 'A region within B.C.', default: undefined },
)

export const RegionSchema = t.Object({
  Caption: t.Optional(t.String({ description: 'The name of the Region.' })),
  ID: t.Optional(RegionIDSchema),
})

export const LocationSchema = t.Object(
  {
    City: t.Optional(t.String({ description: 'The name of the city where the job is located.' })),
    Province: t.Optional(
      t.String({ description: 'The name of the province where the job is located.' }),
    ),
    RegionID: t.Optional(RegionSchema),
    RegionName: t.Optional(
      t.String({ description: 'The name of the region in B.C. where the job is located.' }),
    ),
  },
  {
    description:
      'Details of where a job is located. A job can have up to three associated locations.',
  },
)

export const MajorProjectSchema = t.Object({
  Caption: t.Optional(t.String({ description: 'The name of the Major Project.' })),
  ID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The unique ID of the Major Project in the WorkBC Job Board database. Use this when restricting the Job Feed to only one Major Project.',
    }),
  ),
})

export const RecordTypeSchema = t.UnionEnum(['Undefined', 'Update', 'Delete'], {
  description: 'The type of change that has happened to this job.',
  default: undefined,
})

export const JobSchema = t.Object({
  EmployerName: t.Optional(
    t.String({ description: 'The name of the employer who is offering the job.' }),
  ),
  ExpiryDate: t.Optional(
    t.Date({
      description:
        "The date that the job will expire. It is the caller's responsibility to remove job postings once they expire. After this date the supplied Url will show a 404 page.",
    }),
  ),
  JobDescription: t.Optional(
    t.String({
      description:
        'Details of the job posting. This is limited to 250 characters, and HTML tags are stripped out. For a full description, use the Url property to view the job posting on the WorkBC website.',
    }),
  ),
  JobID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The unique id of the job in the WorkBC Job Board database.',
    }),
  ),
  JobTitle: t.Optional(t.String({ description: 'The name of the job posting.' })),
  JobTypes: t.Optional(
    t.Array(JobTypeSchema, { description: 'The types of work associated with this job.' }),
  ),
  Locations: t.Optional(
    t.Array(LocationSchema, {
      description: 'Details of all of the locations where the job is available.',
    }),
  ),
  MajorProject: t.Optional(MajorProjectSchema),
  PostedDate: t.Optional(t.Date({ description: 'The date that the job was posted.' })),
  RecordType: t.Optional(RecordTypeSchema),
  SalaryMax: t.Optional(t.Number({ format: 'double' })),
  SalaryMin: t.Optional(t.Number({ format: 'double' })),
  SalaryMultiplier: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The amount to multiply SalaryMin and SalaryMax by in order to convert to annual values. This is needed if you want to compare salaries for jobs that have been posted using different salary types.',
    }),
  ),
  SalaryType: t.Optional(t.String()),
  Url: t.Optional(
    t.String({ description: 'The URL for the live job posting on the WorkBC website.' }),
  ),
})

export const JobFeedResponseSchema = t.Object({ Jobs: t.Optional(t.Array(JobSchema)) })
