import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  SchedulerTransitioningExceptionSchema,
  VersionMismatchExceptionSchema,
  UpdateCrawlerScheduleResponseSchema,
  UpdateCrawlerScheduleRequestSchema,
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

export const xAmzTargetAwsGlueUpdateCrawlerScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule',
  describeRoute({
    operationId: 'UpdateCrawlerSchedule',
    description: 'Updates the schedule of a crawler using a <code>cron</code> expression. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateCrawlerScheduleResponseSchema)),
          },
        },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '482': {
        description: 'VersionMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(VersionMismatchExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'SchedulerTransitioningException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SchedulerTransitioningExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationTimeoutExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('AWSGlue.UpdateCrawlerSchedule'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateCrawlerScheduleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
