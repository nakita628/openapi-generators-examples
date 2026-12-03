import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListBusinessReportSchedulesResponseSchema,
  ListBusinessReportSchedulesRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessListBusinessReportSchedulesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules',
  describeRoute({
    operationId: 'ListBusinessReportSchedules',
    description:
      'Lists the details of the schedules that a user configured. A download URL of the report associated with each schedule is returned every time this action is called. A new download URL is returned each time, and is valid for 24 hours.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListBusinessReportSchedulesResponseSchema) },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AlexaForBusiness.ListBusinessReportSchedules'),
    }),
  ),
  validator('json', ListBusinessReportSchedulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
