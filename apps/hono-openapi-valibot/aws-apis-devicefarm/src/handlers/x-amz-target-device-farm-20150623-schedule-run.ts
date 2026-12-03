import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceAccountExceptionSchema,
  ScheduleRunResultSchema,
  ScheduleRunRequestSchema,
  IdempotencyExceptionSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623ScheduleRunHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ScheduleRun',
  describeRoute({
    operationId: 'ScheduleRun',
    description: 'Schedules a run.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ScheduleRunResultSchema) } },
      },
      '480': {
        description: 'ArgumentException',
        content: { 'application/json': { schema: resolver(ArgumentExceptionSchema) } },
      },
      '481': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'IdempotencyException',
        content: { 'application/json': { schema: resolver(IdempotencyExceptionSchema) } },
      },
      '484': {
        description: 'ServiceAccountException',
        content: { 'application/json': { schema: resolver(ServiceAccountExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DeviceFarm_20150623.ScheduleRun'),
    }),
  ),
  validator('json', ScheduleRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
