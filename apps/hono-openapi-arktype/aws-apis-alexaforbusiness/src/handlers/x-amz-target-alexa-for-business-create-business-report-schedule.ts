import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.CreateBusinessReportSchedule'",
    }),
  ),
  validator('json', CreateBusinessReportScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
