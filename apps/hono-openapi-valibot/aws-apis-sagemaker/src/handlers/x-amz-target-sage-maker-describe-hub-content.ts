import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  DescribeHubContentResponseSchema,
  DescribeHubContentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeHubContentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeHubContent',
  describeRoute({
    operationId: 'DescribeHubContent',
    description:
      '<p>Describe the content of a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeHubContentResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': v.literal('SageMaker.DescribeHubContent'),
    }),
  ),
  validator('json', DescribeHubContentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
