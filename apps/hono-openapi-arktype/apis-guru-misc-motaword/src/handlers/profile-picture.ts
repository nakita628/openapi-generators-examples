import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { ErrorSchema, OperationStatusSchema, ProfilePictureUploadSchema } from '../components'

export const profilePictureHandler = new Hono().post(
  '/profile-picture',
  describeRoute({
    description:
      'Upload a profile picture on your account. This is used where your profile is mentioned throughout the platform. Your picture is not used publicly.',
    operationId: 'uploadProfilePicture',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
        description: 'Successful operation',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Email already exists',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'UserNotFound',
      },
    },
    summary: 'Upload profile picture',
    tags: ['User'],
  }),
  validator('json', ProfilePictureUploadSchema),
  validator('form', ProfilePictureUploadSchema),
  (c) => { throw new Error('Not implemented') },
)
