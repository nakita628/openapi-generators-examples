import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.CreateUserProfile'",
    }),
  ),
  validator('json', CreateUserProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
