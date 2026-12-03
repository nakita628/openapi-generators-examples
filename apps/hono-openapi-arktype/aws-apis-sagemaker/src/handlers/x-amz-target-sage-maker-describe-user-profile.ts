import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeUserProfileResponseSchema,
  DescribeUserProfileRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeUserProfile',
  describeRoute({
    operationId: 'DescribeUserProfile',
    description:
      'Describes a user profile. For more information, see <code>CreateUserProfile</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeUserProfileResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeUserProfile'",
    }),
  ),
  validator('json', DescribeUserProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
