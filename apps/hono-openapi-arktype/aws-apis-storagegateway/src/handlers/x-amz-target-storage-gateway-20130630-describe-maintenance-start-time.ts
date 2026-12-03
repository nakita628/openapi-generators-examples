import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeMaintenanceStartTimeOutputSchema,
  DescribeMaintenanceStartTimeInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime',
  describeRoute({
    operationId: 'DescribeMaintenanceStartTime',
    description:
      "Returns your gateway's weekly maintenance start time including the day and time of the week. Note that values are in terms of the gateway's time zone.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeMaintenanceStartTimeOutputSchema) },
        },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: { 'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'StorageGateway_20130630.DescribeMaintenanceStartTime'",
    }),
  ),
  validator('json', DescribeMaintenanceStartTimeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
