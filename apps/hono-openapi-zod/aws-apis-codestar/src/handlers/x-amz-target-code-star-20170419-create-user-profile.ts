import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  CreateUserProfileResultSchema,
  CreateUserProfileRequestSchema,
  UserProfileAlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetCodeStar20170419CreateUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.CreateUserProfile',
  describeRoute({
    operationId: 'CreateUserProfile',
    description:
      "Creates a profile for a user that includes user preferences, such as the display name and email address assocciated with the user, in AWS CodeStar. The user profile is not project-specific. Information in the user profile is displayed wherever the user's information appears to other users in AWS CodeStar.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateUserProfileResultSchema) } },
      },
      '480': {
        description: 'UserProfileAlreadyExistsException',
        content: {
          'application/json': { schema: resolver(UserProfileAlreadyExistsExceptionSchema) },
        },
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
      'x-amz-target': z.literal('CodeStar_20170419.CreateUserProfile'),
    }),
  ),
  validator('json', CreateUserProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
