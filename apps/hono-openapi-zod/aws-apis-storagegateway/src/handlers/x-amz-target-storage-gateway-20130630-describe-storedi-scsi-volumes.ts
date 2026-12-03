import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeStorediSCSIVolumesOutputSchema,
  DescribeStorediSCSIVolumesInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeStorediScsiVolumesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes',
  describeRoute({
    operationId: 'DescribeStorediSCSIVolumes',
    description:
      'Returns the description of the gateway volumes specified in the request. The list of gateway volumes in the request must be from one gateway. In the response, Storage Gateway returns volume information sorted by volume ARNs. This operation is only supported in stored volume gateway type.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeStorediSCSIVolumesOutputSchema) },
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
      'x-amz-target': z.literal('StorageGateway_20130630.DescribeStorediSCSIVolumes'),
    }),
  ),
  validator('json', DescribeStorediSCSIVolumesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
