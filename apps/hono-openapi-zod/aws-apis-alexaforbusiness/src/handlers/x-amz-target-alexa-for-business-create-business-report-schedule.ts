import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.CreateBusinessReportSchedule'),
    }),
  ),
  validator('json', CreateBusinessReportScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
