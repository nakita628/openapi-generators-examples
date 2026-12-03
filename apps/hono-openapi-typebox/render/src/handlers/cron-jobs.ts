import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CronJobRunSchema,
  _401UnauthorizedResponse,
  _406NotAcceptableResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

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

export const cronJobsHandler = new Hono()
  .post(
    '/cron-jobs/:cronJobId/runs',
    describeRoute({
      summary: 'Trigger cron job run',
      description: 'Trigger a run for a cron job and cancel any active runs.',
      operationId: 'run-cron-job',
      tags: ['Services - Cron Jobs'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CronJobRunSchema)) },
          },
        },
        '401': _401UnauthorizedResponse,
        '406': _406NotAcceptableResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ cronJobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cron-jobs/:cronJobId/runs',
    describeRoute({
      summary: 'Cancel running cron job',
      description: 'Cancel a currently running cron job.',
      operationId: 'cancel-cron-job-run',
      tags: ['Services - Cron Jobs'],
      responses: {
        '204': { description: 'Canceled' },
        '401': _401UnauthorizedResponse,
        '406': _406NotAcceptableResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ cronJobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
