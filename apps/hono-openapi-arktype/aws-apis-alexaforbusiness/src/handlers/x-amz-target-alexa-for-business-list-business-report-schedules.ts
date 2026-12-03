import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AlexaForBusiness.ListBusinessReportSchedules'",
    }),
  ),
  validator('json', ListBusinessReportSchedulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
