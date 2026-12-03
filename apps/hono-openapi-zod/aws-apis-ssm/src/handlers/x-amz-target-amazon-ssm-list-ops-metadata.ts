import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  OpsMetadataInvalidArgumentExceptionSchema,
  ListOpsMetadataResultSchema,
  ListOpsMetadataRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListOpsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListOpsMetadata',
  describeRoute({
    operationId: 'ListOpsMetadata',
    description:
      'Amazon Web Services Systems Manager calls this API operation when displaying all Application Manager OpsMetadata objects or blobs.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListOpsMetadataResultSchema) } },
      },
      '480': {
        description: 'OpsMetadataInvalidArgumentException',
        content: {
          'application/json': { schema: resolver(OpsMetadataInvalidArgumentExceptionSchema) },
        },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AmazonSSM.ListOpsMetadata'),
    }),
  ),
  validator('json', ListOpsMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
