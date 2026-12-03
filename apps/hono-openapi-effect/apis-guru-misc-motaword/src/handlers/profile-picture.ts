import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, OperationStatusSchema, ProfilePictureUploadSchema } from '../components'

export const profilePictureHandler = new Hono().post(
  '/profile-picture',
  describeRoute({
    description:
      'Upload a profile picture on your account. This is used where your profile is mentioned throughout the platform. Your picture is not used publicly.',
    operationId: 'uploadProfilePicture',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
          },
        },
        description: 'Successful operation',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Email already exists',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'UserNotFound',
      },
    },
    summary: 'Upload profile picture',
    tags: ['User'],
  }),
  validator('json', Schema.toStandardSchemaV1(ProfilePictureUploadSchema)),
  validator('form', Schema.toStandardSchemaV1(ProfilePictureUploadSchema)),
  (c) => { throw new Error('Not implemented') },
)
