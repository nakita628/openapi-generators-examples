import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  UpdateBusinessReportScheduleResponseSchema,
  UpdateBusinessReportScheduleRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateBusinessReportScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule',
  describeRoute({
    operationId: 'UpdateBusinessReportSchedule',
    description:
      'Updates the configuration of the report delivery schedule with the specified schedule ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateBusinessReportScheduleResponseSchema) },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.UpdateBusinessReportSchedule'),
    }),
  ),
  validator('json', UpdateBusinessReportScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
