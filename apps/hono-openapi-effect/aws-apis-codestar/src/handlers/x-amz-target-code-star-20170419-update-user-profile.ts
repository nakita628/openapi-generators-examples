import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateUserProfileResultSchema)),
          },
        },
      },
      '480': {
        description: 'UserProfileNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UserProfileNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('CodeStar_20170419.UpdateUserProfile'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateUserProfileRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
