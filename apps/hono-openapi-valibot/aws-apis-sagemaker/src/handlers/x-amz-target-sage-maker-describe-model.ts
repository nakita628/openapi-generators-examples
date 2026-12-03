import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DescribeModelOutputSchema, DescribeModelInputSchema } from '../components'

export const xAmzTargetSageMakerDescribeModelHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModel',
  describeRoute({
    operationId: 'DescribeModel',
    description: 'Describes a model that you created using the <code>CreateModel</code> API.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeModelOutputSchema) } },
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
      'x-amz-target': v.literal('SageMaker.DescribeModel'),
    }),
  ),
  validator('json', DescribeModelInputSchema),
  (c) => { throw new Error('Not implemented') },
)
