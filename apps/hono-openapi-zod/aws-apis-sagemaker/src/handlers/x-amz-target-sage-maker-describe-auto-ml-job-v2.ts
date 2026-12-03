import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  DescribeAutoMLJobV2ResponseSchema,
  DescribeAutoMLJobV2RequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeAutoMlJobV2Handler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAutoMLJobV2',
  describeRoute({
    operationId: 'DescribeAutoMLJobV2',
    description:
      '<p>Returns information about an Amazon SageMaker AutoML V2 job.</p> <note> <p>This API action is callable through SageMaker Canvas only. Calling it directly from the CLI or an SDK results in an error.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAutoMLJobV2ResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DescribeAutoMLJobV2'),
    }),
  ),
  validator('json', DescribeAutoMLJobV2RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
