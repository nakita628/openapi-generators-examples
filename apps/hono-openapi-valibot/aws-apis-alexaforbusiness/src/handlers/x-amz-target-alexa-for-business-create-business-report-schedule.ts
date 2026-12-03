import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AlreadyExistsExceptionSchema,
  CreateBusinessReportScheduleResponseSchema,
  CreateBusinessReportScheduleRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessCreateBusinessReportScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule',
  describeRoute({
    operationId: 'CreateBusinessReportSchedule',
    description:
      'Creates a recurring schedule for usage reports to deliver to the specified S3 location with a specified daily or weekly interval.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateBusinessReportScheduleResponseSchema) },
        },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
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
      'x-amz-target': v.literal('AlexaForBusiness.CreateBusinessReportSchedule'),
    }),
  ),
  validator('json', CreateBusinessReportScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
