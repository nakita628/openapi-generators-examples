import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  UserProfileNotFoundExceptionSchema,
  UpdateUserProfileResultSchema,
  UpdateUserProfileRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419UpdateUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.UpdateUserProfile',
  describeRoute({
    operationId: 'UpdateUserProfile',
    description:
      "Updates a user's profile in AWS CodeStar. The user profile is not project-specific. Information in the user profile is displayed wherever the user's information appears to other users in AWS CodeStar. ",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateUserProfileResultSchema) } },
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
      'x-amz-target': z.literal('CodeStar_20170419.UpdateUserProfile'),
    }),
  ),
  validator('json', UpdateUserProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
