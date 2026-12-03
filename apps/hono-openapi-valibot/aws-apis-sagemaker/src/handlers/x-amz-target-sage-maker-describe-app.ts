import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  DescribeAppResponseSchema,
  DescribeAppRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeAppHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeApp',
  describeRoute({
    operationId: 'DescribeApp',
    description: 'Describes the app.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAppResponseSchema) } },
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
      'x-amz-target': v.literal('SageMaker.DescribeApp'),
    }),
  ),
  validator('json', DescribeAppRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
