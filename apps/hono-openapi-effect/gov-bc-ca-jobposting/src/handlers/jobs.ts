import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorSchema, JobFeedResponseSchema } from '../components'

export const jobsHandler = new Hono().post(
  '/jobs',
  describeRoute({
    description:
      'The job feed endpoint returns an array of job records that satisfy the supplied criteria.',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(JobFeedResponseSchema)),
          },
        },
        description: 'A set of job records.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Job Feed',
    tags: ['Job Feed'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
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
        majorProjects: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(true)),
        ).annotate({
          description:
            'When true, only include job postings that have a Major Project associated with them. When false, only include job postings that do not have a Major Project associated with them. If not specified, the data is not filtered by major project, unless the MajorProjectID parameter is used.',
        }),
        region: Schema.Literals([1, 2])
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The unique id of a region within B.C. Only job postings located within the specified region will be included in the response. If not specified, the data is not filtered by region',
          }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
