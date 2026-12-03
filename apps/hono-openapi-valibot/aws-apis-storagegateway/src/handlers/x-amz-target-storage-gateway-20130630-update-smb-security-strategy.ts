import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.UpdateSMBSecurityStrategy'),
    }),
  ),
  validator('json', UpdateSMBSecurityStrategyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
