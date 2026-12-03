import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteBusinessReportScheduleResponseSchema,
  DeleteBusinessReportScheduleRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteBusinessReportScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule',
  describeRoute({
    operationId: 'DeleteBusinessReportSchedule',
    description: 'Deletes the recurring report delivery schedule with the specified schedule ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteBusinessReportScheduleResponseSchema) },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': v.literal('AlexaForBusiness.DeleteBusinessReportSchedule'),
    }),
  ),
  validator('json', DeleteBusinessReportScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
