import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  UpdateMaintenanceStartTimeOutputSchema,
  UpdateMaintenanceStartTimeInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime',
  describeRoute({
    operationId: 'UpdateMaintenanceStartTime',
    description:
      "Updates a gateway's weekly maintenance start time information, including day and time of the week. The maintenance time is the time in your gateway's time zone.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateMaintenanceStartTimeOutputSchema) },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.UpdateMaintenanceStartTime'),
    }),
  ),
  validator('json', UpdateMaintenanceStartTimeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
