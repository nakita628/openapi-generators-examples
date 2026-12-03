import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DescribeProjectOutputSchema, DescribeProjectInputSchema } from '../components'

export const xAmzTargetSageMakerDescribeProjectHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeProject',
  describeRoute({
    operationId: 'DescribeProject',
    description: 'Describes the details of a project.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeProjectOutputSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeProject'",
    }),
  ),
  validator('json', DescribeProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)
