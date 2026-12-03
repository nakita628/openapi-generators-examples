import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  DescribeUserProfileResultSchema,
  DescribeUserProfileRequestSchema,
  UserProfileNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetCodeStar20170419DescribeUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.DescribeUserProfile',
  describeRoute({
    operationId: 'DescribeUserProfile',
    description: 'Describes a user in AWS CodeStar and the user attributes across all projects.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeUserProfileResultSchema) } },
      },
      '480': {
        description: 'UserProfileNotFoundException',
        content: { 'application/json': { schema: resolver(UserProfileNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': "'CodeStar_20170419.DescribeUserProfile'",
    }),
  ),
  validator('json', DescribeUserProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
