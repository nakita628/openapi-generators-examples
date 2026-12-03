import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, JobFeedResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const jobsHandler = new Hono().post(
  '/jobs',
  describeRoute({
    description:
      'The job feed endpoint returns an array of job records that satisfy the supplied criteria.',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(JobFeedResponseSchema)) },
        },
        description: 'A set of job records.',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Unexpected error',
      },
    },
    summary: 'Job Feed',
    tags: ['Job Feed'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        city: Type.Optional(
          Type.Union([Type.Literal('Victoria'), Type.Literal('Vancouver')], {
            description:
              'The name of a city within B.C. Only job postings located within the specified city will be included in the response. If not specified, the data is not filtered by city.',
            default: 'Victoria',
          }),
        ),
        jobTypes: Type.Optional(
          Type.Any({
            description:
              'ID values for types of job to filter on. Only job postings matching all specified values will be included in the response. If not specified, the data is not filtered by job type.',
          }),
        ),
        lastRequestDate: Type.Optional(
          Type.Literal('2018-08-29T00:00:00.000Z', {
            description:
              'The date of the last request. Only job postings changed or deleted after this time will be included in the response. Default is _today_ - 10 days.',
          }),
        ),
        majorProjects: Type.Optional(
          Type.Boolean({
            description:
              'When true, only include job postings that have a Major Project associated with them. When false, only include job postings that do not have a Major Project associated with them. If not specified, the data is not filtered by major project, unless the MajorProjectID parameter is used.',
            default: true,
          }),
        ),
        region: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2)], {
            description:
              'The unique id of a region within B.C. Only job postings located within the specified region will be included in the response. If not specified, the data is not filtered by region',
            default: 1,
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
