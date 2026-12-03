import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeChapCredentialsOutputSchema,
  DescribeChapCredentialsInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeChapCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials',
  describeRoute({
    operationId: 'DescribeChapCredentials',
    description:
      'Returns an array of Challenge-Handshake Authentication Protocol (CHAP) credentials information for a specified iSCSI target, one for each target-initiator pair. This operation is supported in the volume and tape gateway types.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeChapCredentialsOutputSchema) } },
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
      'x-amz-target': v.literal('StorageGateway_20130630.DescribeChapCredentials'),
    }),
  ),
  validator('json', DescribeChapCredentialsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
