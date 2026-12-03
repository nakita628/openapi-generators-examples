import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  UpdateJobShipmentStateResultSchema,
  UpdateJobShipmentStateRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateJobShipmentStateHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState',
    describeRoute({
      operationId: 'UpdateJobShipmentState',
      description: 'Updates the state when a shipment state changes to a different state.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateJobShipmentStateResultSchema) } },
        },
        '480': {
          description: 'InvalidResourceException',
          content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
        },
        '481': {
          description: 'InvalidJobStateException',
          content: { 'application/json': { schema: resolver(InvalidJobStateExceptionSchema) } },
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
        'x-amz-target': z.literal('AWSIESnowballJobManagementService.UpdateJobShipmentState'),
      }),
    ),
    validator('json', UpdateJobShipmentStateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
