import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListOpsMetadata'",
    }),
  ),
  validator('json', ListOpsMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
