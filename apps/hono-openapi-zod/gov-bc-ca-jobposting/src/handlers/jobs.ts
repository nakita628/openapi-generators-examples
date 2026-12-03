import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, JobFeedResponseSchema } from '../components'

export const jobsHandler = new Hono().post(
  '/jobs',
  describeRoute({
    description:
      'The job feed endpoint returns an array of job records that satisfy the supplied criteria.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(JobFeedResponseSchema) } },
        description: 'A set of job records.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Unexpected error',
      },
    },
    summary: 'Job Feed',
    tags: ['Job Feed'],
  }),
  validator(
    'json',
    z.object({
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
  ),
  (c) => { throw new Error('Not implemented') },
)
