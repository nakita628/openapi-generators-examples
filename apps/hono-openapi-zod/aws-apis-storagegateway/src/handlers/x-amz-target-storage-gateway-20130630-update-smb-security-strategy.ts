import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  UpdateSMBSecurityStrategyOutputSchema,
  UpdateSMBSecurityStrategyInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630UpdateSmbSecurityStrategyHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy',
  describeRoute({
    operationId: 'UpdateSMBSecurityStrategy',
    description:
      '<p>Updates the SMB security strategy on a file gateway. This action is only supported in file gateways.</p> <note> <p>This API is called Security level in the User Guide.</p> <p>A higher security level can affect performance of the gateway.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateSMBSecurityStrategyOutputSchema) },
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
      'x-amz-target': z.literal('StorageGateway_20130630.UpdateSMBSecurityStrategy'),
    }),
  ),
  validator('json', UpdateSMBSecurityStrategyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
