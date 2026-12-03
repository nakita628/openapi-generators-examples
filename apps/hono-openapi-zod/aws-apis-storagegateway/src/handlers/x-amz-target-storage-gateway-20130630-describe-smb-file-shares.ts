import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeSMBFileSharesOutputSchema,
  DescribeSMBFileSharesInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeSmbFileSharesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares',
  describeRoute({
    operationId: 'DescribeSMBFileShares',
    description:
      'Gets a description for one or more Server Message Block (SMB) file shares from a S3 File Gateway. This operation is only supported for S3 File Gateways.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeSMBFileSharesOutputSchema) } },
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
      'x-amz-target': z.literal('StorageGateway_20130630.DescribeSMBFileShares'),
    }),
  ),
  validator('json', DescribeSMBFileSharesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
