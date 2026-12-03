import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  DescribeTrialComponentResponseSchema,
  DescribeTrialComponentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeTrialComponentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeTrialComponent',
  describeRoute({
    operationId: 'DescribeTrialComponent',
    description: "Provides a list of a trials component's properties.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeTrialComponentResponseSchema) } },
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
      'x-amz-target': v.literal('SageMaker.DescribeTrialComponent'),
    }),
  ),
  validator('json', DescribeTrialComponentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
