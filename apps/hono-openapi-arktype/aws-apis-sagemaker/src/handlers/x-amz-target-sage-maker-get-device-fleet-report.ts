import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.GetDeviceFleetReport'",
    }),
  ),
  validator('json', GetDeviceFleetReportRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
