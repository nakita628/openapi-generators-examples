import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DescribeAutoMLJobV2'",
    }),
  ),
  validator('json', DescribeAutoMLJobV2RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
