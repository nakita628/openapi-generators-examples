import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeSMBSettingsOutputSchema,
  DescribeSMBSettingsInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeSmbSettingsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings',
  describeRoute({
    operationId: 'DescribeSMBSettings',
    description:
      'Gets a description of a Server Message Block (SMB) file share settings from a file gateway. This operation is only supported for file gateways.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeSMBSettingsOutputSchema) } },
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
      'x-amz-target': v.literal('StorageGateway_20130630.DescribeSMBSettings'),
    }),
  ),
  validator('json', DescribeSMBSettingsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
