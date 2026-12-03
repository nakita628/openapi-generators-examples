import { Type, type Static } from 'typebox'

export const ErrorSchema = Type.Object({ Message: Type.Optional(Type.String()) }, { ref: 'Error' })

export type Error = Static<typeof ErrorSchema>

export const SubIndustrySchema = Type.Object(
  {
    Caption: Type.Optional(Type.String({ description: 'The name of the SubIndustries.' })),
    ID: Type.Optional(Type.Integer({ description: 'Sub Industry ID.' })),
  },
  { ref: 'SubIndustry' },
)

export type SubIndustry = Static<typeof SubIndustrySchema>

export const IndustrySchema = Type.Object(
  {
    Caption: Type.Optional(Type.String({ description: 'The name of the Industries.' })),
    ID: Type.Optional(Type.Integer({ description: 'Industry ID.' })),
    SubIndustries: Type.Optional(Type.Array(SubIndustrySchema)),
  },
  { ref: 'Industry' },
)

export type Industry = Static<typeof IndustrySchema>

export const JobTypeIDSchema = Type.Union(
  [
    Type.Literal('Undefined0'),
    Type.Literal('Full-Time'),
    Type.Literal('Part-Time'),
    Type.Literal('Contract'),
    Type.Literal('Undefined4'),
    Type.Literal('Undefined5'),
    Type.Literal('Student'),
    Type.Literal('Undefined7'),
    Type.Literal('Undefined8'),
    Type.Literal('Casual'),
    Type.Literal('Seasonal'),
    Type.Literal('Temporary'),
    Type.Literal('Permanent'),
    Type.Literal('Co-op'),
    Type.Literal('Apprenticeship'),
  ],
  { ref: 'JobTypeID', description: 'The type of work.' },
)

export type JobTypeID = Static<typeof JobTypeIDSchema>

export const JobTypeSchema = Type.Object(
  {
    Caption: Type.Optional(Type.String({ description: 'The name of the Job Type.' })),
    ID: Type.Optional(JobTypeIDSchema),
  },
  { ref: 'JobType' },
)

export type JobType = Static<typeof JobTypeSchema>

export const RegionIDSchema = Type.Union(
  [
    Type.Literal('Undefined'),
    Type.Literal('Vancouver Island/Coast'),
    Type.Literal('Mainland/Southwest'),
    Type.Literal('Thompson-Okanagan'),
    Type.Literal('Kootenay'),
    Type.Literal('Cariboo'),
    Type.Literal('North Coast'),
    Type.Literal('Nechako'),
    Type.Literal('Northeast'),
  ],
  { ref: 'RegionID', description: 'A region within B.C.' },
)

export type RegionID = Static<typeof RegionIDSchema>

export const RegionSchema = Type.Object(
  {
    Caption: Type.Optional(Type.String({ description: 'The name of the Region.' })),
    ID: Type.Optional(RegionIDSchema),
  },
  { ref: 'Region' },
)

export type Region = Static<typeof RegionSchema>

export const LocationSchema = Type.Object(
  {
    City: Type.Optional(
      Type.String({ description: 'The name of the city where the job is located.' }),
    ),
    Province: Type.Optional(
      Type.String({ description: 'The name of the province where the job is located.' }),
    ),
    RegionID: Type.Optional(RegionSchema),
    RegionName: Type.Optional(
      Type.String({ description: 'The name of the region in B.C. where the job is located.' }),
    ),
  },
  {
    ref: 'Location',
    description:
      'Details of where a job is located. A job can have up to three associated locations.',
  },
)

export type Location = Static<typeof LocationSchema>

export const MajorProjectSchema = Type.Object(
  {
    Caption: Type.Optional(Type.String({ description: 'The name of the Major Project.' })),
    ID: Type.Optional(
      Type.Integer({
        description:
          'The unique ID of the Major Project in the WorkBC Job Board database. Use this when restricting the Job Feed to only one Major Project.',
      }),
    ),
  },
  { ref: 'MajorProject' },
)

export type MajorProject = Static<typeof MajorProjectSchema>

export const RecordTypeSchema = Type.Union(
  [Type.Literal('Undefined'), Type.Literal('Update'), Type.Literal('Delete')],
  { ref: 'RecordType', description: 'The type of change that has happened to this job.' },
)

export type RecordType = Static<typeof RecordTypeSchema>

export const JobSchema = Type.Object(
  {
    EmployerName: Type.Optional(
      Type.String({ description: 'The name of the employer who is offering the job.' }),
    ),
    ExpiryDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The date that the job will expire. It is the caller's responsibility to remove job postings once they expire. After this date the supplied Url will show a 404 page.",
      }),
    ),
    JobDescription: Type.Optional(
      Type.String({
        description:
          'Details of the job posting. This is limited to 250 characters, and HTML tags are stripped out. For a full description, use the Url property to view the job posting on the WorkBC website.',
      }),
    ),
    JobID: Type.Optional(
      Type.Integer({ description: 'The unique id of the job in the WorkBC Job Board database.' }),
    ),
    JobTitle: Type.Optional(Type.String({ description: 'The name of the job posting.' })),
    JobTypes: Type.Optional(
      Type.Array(JobTypeSchema, { description: 'The types of work associated with this job.' }),
    ),
    Locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'Details of all of the locations where the job is available.',
      }),
    ),
    MajorProject: Type.Optional(MajorProjectSchema),
    PostedDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date that the job was posted.' }),
    ),
    RecordType: Type.Optional(RecordTypeSchema),
    SalaryMax: Type.Optional(Type.Number()),
    SalaryMin: Type.Optional(Type.Number()),
    SalaryMultiplier: Type.Optional(
      Type.Integer({
        description:
          'The amount to multiply SalaryMin and SalaryMax by in order to convert to annual values. This is needed if you want to compare salaries for jobs that have been posted using different salary types.',
      }),
    ),
    SalaryType: Type.Optional(Type.String()),
    Url: Type.Optional(
      Type.String({ description: 'The URL for the live job posting on the WorkBC website.' }),
    ),
  },
  { ref: 'Job' },
)

export type Job = Static<typeof JobSchema>

export const JobFeedResponseSchema = Type.Object(
  { Jobs: Type.Optional(Type.Array(JobSchema)) },
  { ref: 'JobFeedResponse' },
)

export type JobFeedResponse = Static<typeof JobFeedResponseSchema>
