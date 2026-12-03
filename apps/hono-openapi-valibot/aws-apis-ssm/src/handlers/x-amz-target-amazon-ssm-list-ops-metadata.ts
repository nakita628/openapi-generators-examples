import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AmazonSSM.ListOpsMetadata'),
    }),
  ),
  validator('json', ListOpsMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
