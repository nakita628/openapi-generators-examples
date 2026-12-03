import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DescribeModel'",
    }),
  ),
  validator('json', DescribeModelInputSchema),
  (c) => { throw new Error('Not implemented') },
)
