import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DescribeProject'),
    }),
  ),
  validator('json', DescribeProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)
