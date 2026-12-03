import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      city: v.pipe(
        v.optional(v.picklist(['Victoria', 'Vancouver']), 'Victoria'),
        v.description(
          'The name of a city within B.C. Only job postings located within the specified city will be included in the response. If not specified, the data is not filtered by city.',
        ),
      ),
      jobTypes: v.optional(
        v.pipe(
          v.union([
            v.custom<[1]>((input) => Array.isArray(input) && input.length === 1 && input[0] === 1),
            v.custom<[2]>((input) => Array.isArray(input) && input.length === 1 && input[0] === 2),
          ]),
          v.description(
            'ID values for types of job to filter on. Only job postings matching all specified values will be included in the response. If not specified, the data is not filtered by job type.',
          ),
        ),
      ),
      lastRequestDate: v.optional(
        v.pipe(
          v.literal('2018-08-29T00:00:00.000Z'),
          v.description(
            'The date of the last request. Only job postings changed or deleted after this time will be included in the response. Default is _today_ - 10 days.',
          ),
        ),
      ),
      majorProjects: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'When true, only include job postings that have a Major Project associated with them. When false, only include job postings that do not have a Major Project associated with them. If not specified, the data is not filtered by major project, unless the MajorProjectID parameter is used.',
        ),
      ),
      region: v.pipe(
        v.optional(v.union([v.literal(1), v.literal(2)]), 1),
        v.description(
          'The unique id of a region within B.C. Only job postings located within the specified region will be included in the response. If not specified, the data is not filtered by region',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
