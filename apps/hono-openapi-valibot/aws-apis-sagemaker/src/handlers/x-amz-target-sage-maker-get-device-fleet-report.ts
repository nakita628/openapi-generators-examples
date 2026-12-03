import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GetDeviceFleetReportResponseSchema,
  GetDeviceFleetReportRequestSchema,
} from '../components'

export const xAmzTargetSageMakerGetDeviceFleetReportHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.GetDeviceFleetReport',
  describeRoute({
    operationId: 'GetDeviceFleetReport',
    description: 'Describes a fleet.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDeviceFleetReportResponseSchema) } },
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
      'x-amz-target': v.literal('SageMaker.GetDeviceFleetReport'),
    }),
  ),
  validator('json', GetDeviceFleetReportRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
