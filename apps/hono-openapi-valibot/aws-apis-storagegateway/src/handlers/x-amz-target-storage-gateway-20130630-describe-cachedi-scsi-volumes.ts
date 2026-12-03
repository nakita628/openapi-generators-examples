import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeCachediSCSIVolumesOutputSchema,
  DescribeCachediSCSIVolumesInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeCachediScsiVolumesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes',
  describeRoute({
    operationId: 'DescribeCachediSCSIVolumes',
    description:
      '<p>Returns a description of the gateway volumes specified in the request. This operation is only supported in the cached volume gateway types.</p> <p>The list of gateway volumes in the request must be from one gateway. In the response, Storage Gateway returns volume information sorted by volume Amazon Resource Name (ARN).</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeCachediSCSIVolumesOutputSchema) },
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
      'x-amz-target': v.literal('StorageGateway_20130630.DescribeCachediSCSIVolumes'),
    }),
  ),
  validator('json', DescribeCachediSCSIVolumesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
