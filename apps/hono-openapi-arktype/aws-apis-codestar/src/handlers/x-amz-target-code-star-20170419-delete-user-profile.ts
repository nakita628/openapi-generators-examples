import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  DeleteUserProfileResultSchema,
  DeleteUserProfileRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419DeleteUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.DeleteUserProfile',
  describeRoute({
    operationId: 'DeleteUserProfile',
    description:
      'Deletes a user profile in AWS CodeStar, including all personal preference data associated with that profile, such as display name and email address. It does not delete the history of that user, for example the history of commits made by that user.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteUserProfileResultSchema) } },
      },
      '480': {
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
      'x-amz-target': "'CodeStar_20170419.DeleteUserProfile'",
    }),
  ),
  validator('json', DeleteUserProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
