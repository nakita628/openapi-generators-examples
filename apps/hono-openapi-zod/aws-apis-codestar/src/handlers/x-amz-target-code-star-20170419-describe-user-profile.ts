import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeStar_20170419.DescribeUserProfile'),
    }),
  ),
  validator('json', DescribeUserProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
