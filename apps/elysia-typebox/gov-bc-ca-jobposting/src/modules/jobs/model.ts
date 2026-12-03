import { t, type UnwrapSchema } from 'elysia'

export const JobsModel = {
  postJobsBody: t.Object({
    city: t.Optional(
      t.UnionEnum(['Victoria', 'Vancouver'], {
        description:
          'The name of a city within B.C. Only job postings located within the specified city will be included in the response. If not specified, the data is not filtered by city.',
        default: 'Victoria',
      }),
    ),
    jobTypes: t.Optional(
      t.Union([t.Tuple([t.Literal(1)]), t.Tuple([t.Literal(2)])], {
        description:
          'ID values for types of job to filter on. Only job postings matching all specified values will be included in the response. If not specified, the data is not filtered by job type.',
        default: [1],
      }),
    ),
    lastRequestDate: t.Optional(
      t.Literal('2018-08-29T00:00:00.000Z', {
        description:
          'The date of the last request. Only job postings changed or deleted after this time will be included in the response. Default is _today_ - 10 days.',
        default: '2018-08-29',
      }),
    ),
    majorProjects: t.Optional(
      t.Boolean({
        description:
          'When true, only include job postings that have a Major Project associated with them. When false, only include job postings that do not have a Major Project associated with them. If not specified, the data is not filtered by major project, unless the MajorProjectID parameter is used.',
        default: true,
      }),
    ),
    region: t.Optional(
      t.UnionEnum([1, 2], {
        description:
          'The unique id of a region within B.C. Only job postings located within the specified region will be included in the response. If not specified, the data is not filtered by region',
        default: 1,
      }),
    ),
  }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
